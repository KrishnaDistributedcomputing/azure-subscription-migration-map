import { test, expect, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { finalQuestions, lifecycleStages, modernCourse, modernLessons, modernModules, modernWorkshops, salesChannels } from "../../src/lib/modern-sales-course";
import { newTrainingProgress, trainingStorageKey } from "../../src/lib/business-training";
import { completedModernProgress } from "../modern-sales-fixture";
import { modernLessonGuides } from "../../src/lib/modern-sales-guides";

async function chooseLesson(page: Page, id: string) {
  const lesson = modernLessons.find(item => item.id === id);
  const definition = modernModules.find(item => item.id === lesson?.module);
  if (!lesson || !definition) throw new Error("Missing test lesson or module.");
  const group = page.locator(".modern-syllabus details").filter({ hasText: definition.title });
  if (await group.getAttribute("open") === null) await group.locator("summary").click({ position: { x: 20, y: 20 } });
  await group.getByRole("button").filter({ hasText: lesson.title }).click();
}

test("both courses are discoverable and all nineteen lessons expose their complete playbooks", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#training a[href='/training/modern-sales']")).toBeVisible();
  await page.goto("/training");
  await page.locator("#training-courses a[href='/training/modern-sales']").click();
  await expect(page.getByRole("heading", { name: "From first hello to next purchase." })).toBeVisible();
  await expect(page.locator(".modern-syllabus details")).toHaveCount(7);
  await expect(page.locator(".modern-syllabus button")).toHaveCount(19);
  for (const lesson of modernLessons) {
    await chooseLesson(page, lesson.id);
    await expect(page.locator("#modern-lesson-heading")).toHaveText(lesson.title);
    await expect(page.locator("#modern-lesson .training-question")).toHaveCount(3);
    await expect(page.locator("#modern-example-heading")).toHaveText(modernLessonGuides[lesson.id].example.title);
    await expect(page.locator(".modern-guide-decisions > li")).toHaveCount(3);
    await expect(page.locator(".modern-runbook ol > li")).toHaveCount(5);
    if (lesson.channel) await expect(page.locator(".modern-lifecycle-table > div")).toHaveCount(5);
    await expect(page.locator("#modern-workshop-heading")).toHaveText(modernWorkshops.find(workshop => workshop.id === lesson.module)?.title ?? "");
  }
  await page.locator("#training-courses a[href='/training']").click();
  await expect(page.locator("#lesson-heading")).toBeVisible();
});

test("expanded field guides diagnose failure, adapt buyer context, and offer a practice shortcut without changing progress", async ({ page }) => {
  await page.goto("/training/modern-sales?lesson=retail");
  const before = await page.evaluate(key => localStorage.getItem(key), modernCourse.storageKey);
  await page.locator(".modern-failure-guide summary").click();
  await expect(page.locator(".modern-failure-pattern")).toHaveCount(3);
  await expect(page.locator(".modern-failure-guide")).toContainText("ROAS rises but contribution disappoints");
  await page.locator(".modern-application-guide summary").click();
  await expect(page.locator(".modern-guide-applications")).toContainText("Business-account context");
  await expect(page.locator(".modern-job-aid")).toHaveText(modernLessonGuides.retail.jobAid);
  await page.getByRole("link", { name: "Jump to this lesson's practice" }).click();
  await expect(page.locator("#modern-reflection")).toBeInViewport();
  expect(await page.evaluate(key => localStorage.getItem(key), modernCourse.storageKey)).toBe(before);
  await expect(page.getByTestId("modern-completed")).toHaveText("0 of 19 lesson checks");
});

test("lesson review, correct submission, retry, deep link, and resume restore on the device", async ({ page }) => {
  await page.goto("/training/modern-sales?lesson=youtube");
  await page.getByRole("button", { name: "Check my answers", exact: true }).click();
  await expect(page.locator("#modern-lesson .training-error")).toContainText("Answer all three");
  await page.locator("#modern-reflection").fill("Fictional plan: verify audience permission, pass minimum context, and assign delivery and support roles.");
  await page.locator("#modern-lesson").getByRole("checkbox").check();
  const lesson = modernLessons.find(item => item.id === "youtube");
  if (!lesson) throw new Error("Missing YouTube lesson.");
  for (const [index, question] of lesson.quiz.entries())
    await page.locator("#modern-lesson .training-question").nth(index).getByRole("radio").nth(question.answer).check();
  await page.getByRole("button", { name: "Check my answers", exact: true }).click();
  await expect(page.getByTestId("modern-completed")).toHaveText("1 of 19 lesson checks");
  await page.goto("/training/modern-sales");
  await expect(page.locator("#modern-lesson-heading")).toHaveText(lesson.title);
  await expect(page.locator("#modern-reflection")).toHaveValue(/Fictional plan/);
  await page.locator("#modern-lesson .training-question").first().getByRole("radio").nth(1).check();
  await expect(page.getByTestId("modern-completed")).toHaveText("0 of 19 lesson checks");
  await page.getByRole("button", { name: "Check my answers", exact: true }).click();
  await expect(page.locator("#modern-lesson .training-quiz-result")).toContainText("2 of 3 correct");
  await page.goto("/training/modern-sales?lesson=unknown");
  await expect(page.locator(".modern-link-warning")).toContainText("Unknown or ambiguous");
});

test("channel shortlist validates its cap, saves all stage maps, and revokes review on edits", async ({ page }) => {
  await page.goto("/training/modern-sales?lesson=youtube");
  const workshop = page.locator("#modern-workshop");
  const choices = page.locator(".modern-channel-choices input");
  await choices.nth(0).check(); await choices.nth(1).check(); await choices.nth(2).check();
  await choices.nth(3).click();
  await expect(page.locator(".modern-channel-planner .training-error")).toContainText("at most three");
  await expect(choices.nth(3)).not.toBeChecked();
  await choices.nth(2).uncheck();
  const review = workshop.getByRole("checkbox", { name: "I reviewed this complete workshop" });
  await expect(review).toBeDisabled();
  const practice = "Fictional plan: verify current eligibility, carry permission and source context, assign a role, and review a small pilot with rollback.";
  for (const channel of salesChannels.slice(0, 2)) {
    await page.getByLabel("Edit selected channel").selectOption(channel.id);
    for (const stage of lifecycleStages) {
      await page.getByLabel(`${stage.title} action`, { exact: true }).fill(practice);
      await page.getByLabel(`${stage.title} planned tool`, { exact: true }).fill("Practice worksheet");
      await page.getByLabel(`${stage.title} minimum handoff context`, { exact: true }).fill(practice);
    }
  }
  for (const field of modernWorkshops.find(item => item.id === "channels")?.fields ?? [])
    await page.locator(`#workshop-channels-${field.id}`).fill(practice);
  await expect(review).toBeEnabled(); await review.check();
  await expect(page.getByTestId("modern-workshops-completed")).toHaveText("1 of 7 workshops reviewed");
  await page.reload();
  await expect(review).toBeChecked();
  await page.getByLabel("Edit selected channel").selectOption("instagram");
  await expect(page.getByRole("textbox", { name: "Post-sales support action", exact: true })).toHaveValue(practice);
  await page.getByRole("textbox", { name: "Post-sales support action", exact: true }).fill(`${practice} Edited.`);
  await expect(review).not.toBeChecked();
  await expect(page.getByTestId("modern-workshops-completed")).toHaveText("0 of 7 workshops reviewed");
});

test("journey workshop rejects service-only marketing permission and restores synthetic handoffs", async ({ page }) => {
  const progress = completedModernProgress();
  progress.workshops.journey.reviewed = false;
  progress.journey[0].permission = "service-only";
  await page.goto("/training/modern-sales");
  await page.evaluate(({ key, progress }) => localStorage.setItem(key, JSON.stringify(progress)), { key: modernCourse.storageKey, progress });
  await page.goto("/training/modern-sales?lesson=journey");
  const review = page.locator("#modern-workshop").getByRole("checkbox", { name: "I reviewed this complete workshop" });
  await expect(review).toBeDisabled();
  await page.getByText("Show remaining workshop requirements", { exact: true }).click();
  await expect(page.locator(".modern-missing")).toContainText("Marketing touches require");
  await page.getByLabel("Touch 1 permission scope").selectOption("marketing-permitted");
  await expect(review).toBeEnabled(); await review.check();
  await page.reload();
  await expect(review).toBeChecked();
  await expect(page.getByRole("combobox", { name: "Touch 3 channel", exact: true })).toHaveValue("messaging");
  await page.getByLabel("Touch 1 permission scope").selectOption("opted-out");
  await expect(review).not.toBeChecked(); await expect(review).toBeDisabled();
});

test("metric worksheet saves exact cents, restores inputs, validates counts, and exposes unavailable denominators", async ({ page }) => {
  await page.goto("/training/modern-sales");
  await expect(page.locator("[data-metric='cpl']")).toHaveText("$2.50");
  await expect(page.locator("[data-metric='roas']")).toHaveText("4.00 x");
  await expect(page.locator("#modern-metrics")).toContainText("2 unanswered tickets; 4 unresolved tickets");
  await page.getByLabel("Matching ad spend (USD)").fill("125.75");
  await page.getByRole("button", { name: "Calculate and save metric worksheet" }).click();
  await expect(page.locator("[data-metric='cpl']")).toHaveText("$1.26");
  await page.reload();
  await expect(page.getByLabel("Matching ad spend (USD)")).toHaveValue("125.75");
  await page.getByLabel("Permitted paid-campaign leads", { exact: true }).fill("1001");
  await page.getByRole("button", { name: "Calculate and save metric worksheet" }).click();
  await expect(page.locator("#modern-metrics .training-error")).toContainText("leads cannot exceed visitors");
  for (const input of await page.locator("#modern-metrics input").all()) await input.fill("0");
  await page.getByRole("button", { name: "Calculate and save metric worksheet" }).click();
  await expect(page.locator("#modern-metrics [data-metric]")).toHaveCount(11);
  for (const output of await page.locator("#modern-metrics [data-metric]").all()) await expect(output).toHaveText("Not measurable");
});

test("evidence, case, and glossary searches retain explicit source gaps and clear empty results", async ({ page }) => {
  await page.goto("/training/modern-sales");
  await page.getByLabel("Search supplied market evidence").fill("global social");
  await expect(page.locator(".modern-evidence tbody tr")).toHaveCount(1);
  await expect(page.locator(".modern-evidence tbody")).toContainText("No direct source supplied");
  await page.getByLabel("Search supplied market evidence").fill("no-such-evidence");
  await expect(page.locator(".modern-evidence")).toContainText("No supplied evidence matches");
  await page.getByLabel("Search reported cases").fill("Thrasio");
  await expect(page.locator(".modern-case")).toHaveCount(1);
  await page.locator(".modern-case summary").click({ position: { x: 20, y: 20 } });
  await expect(page.locator(".modern-case")).toContainText("not independently checked");
  await page.getByLabel("Search training glossary").fill("GMV");
  await expect(page.locator(".modern-glossary dt")).toHaveCount(1);
  await page.getByLabel("Search training glossary").fill("no-such-term");
  await expect(page.locator("#modern-glossary")).toContainText("No glossary terms match");
  await chooseLesson(page, "youtube");
  await page.locator(".modern-channel-playbook .training-text-link").first().click();
  await expect(page.getByLabel("Search reported cases")).toHaveValue("");
  await expect(page.locator(`#sales-case-${salesChannels[0].caseIds[0]}`)).toBeInViewport();
});

test("final threshold, complete-course gates, and JSON/Markdown downloads remain honest without mutations", async ({ page }) => {
  const mutations: string[] = [];
  const errors: string[] = [];
  page.on("request", request => { if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method())) mutations.push(request.url()); });
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/training/modern-sales");
  await page.getByRole("button", { name: "Check final answers" }).click();
  await expect(page.locator("#modern-final .training-error")).toContainText("Answer all eight");
  const progress = completedModernProgress();
  progress.final.submitted = false;
  progress.final.answers[0] = (finalQuestions[0].answer + 1) % 3;
  progress.final.answers[1] = (finalQuestions[1].answer + 1) % 3;
  await page.evaluate(({ key, progress }) => localStorage.setItem(key, JSON.stringify(progress)), { key: modernCourse.storageKey, progress });
  await page.reload();
  await page.getByRole("button", { name: "Check final answers" }).click();
  await expect(page.getByTestId("modern-final-result")).toContainText("6 of 8 correct");
  await expect(page.getByRole("region", { name: "Modern sales course completion" })).toHaveCount(0);
  await page.locator("#modern-final .training-question").nth(1).getByRole("radio").nth(finalQuestions[1].answer).check();
  await page.getByRole("button", { name: "Check final answers" }).click();
  await expect(page.getByTestId("modern-final-result")).toContainText("7 of 8 correct");
  await expect(page.getByRole("region", { name: "Modern sales course completion" })).toBeVisible();
  for (const [button, extension, assertion] of [
    ["Download course backup", ".json", '"modern-sales-v1"'],
    ["Download practice brief", ".md", "Self-study completed."]
  ]) {
    const downloadEvent = page.waitForEvent("download");
    await page.getByRole("button", { name: button }).click();
    const download = await downloadEvent;
    expect(download.suggestedFilename()).toContain(extension);
    const path = await download.path();
    if (!path) throw new Error("Course download missing.");
    expect(await readFile(path, "utf8")).toContain(assertion);
  }
  expect(errors).toEqual([]); expect(mutations).toEqual([]);
});

test("corrupt records and quota failures are explicit, backups preserve work, and reset leaves Foundations untouched", async ({ page }) => {
  await page.goto("/training/modern-sales");
  const foundations = JSON.stringify(newTrainingProgress());
  await page.evaluate(({ key, foundationsKey, foundations }) => {
    localStorage.setItem(key, "{broken"); localStorage.setItem(foundationsKey, foundations);
  }, { key: modernCourse.storageKey, foundationsKey: trainingStorageKey, foundations });
  await page.reload();
  await expect(page.locator(".training-device-panel .training-error")).toContainText("not been overwritten");
  await expect(page.locator("#modern-reflection")).toBeDisabled();
  await expect(page.getByRole("button", { name: "Download practice brief" })).toBeDisabled();
  page.once("dialog", dialog => dialog.dismiss());
  await page.getByRole("button", { name: "Clear this course data" }).click();
  expect(await page.evaluate(key => localStorage.getItem(key), modernCourse.storageKey)).toBe("{broken");
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Clear this course data" }).click();
  await expect(page.locator("#modern-reflection")).toBeEnabled();
  expect(await page.evaluate(key => localStorage.getItem(key), trainingStorageKey)).toBe(foundations);
  await page.evaluate(key => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw new DOMException("Practice quota exhausted", "QuotaExceededError");
      original.call(this, name, value);
    };
  }, modernCourse.storageKey);
  await page.locator("#modern-reflection").fill("Fictional memory-only practice: verify permission and pass context to a named delivery role.");
  await expect(page.locator(".training-device-panel .training-error")).toContainText("could not be saved");
  const downloadEvent = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download course backup" }).click();
  const path = await (await downloadEvent).path();
  if (!path) throw new Error("Quota-failed backup missing.");
  expect(JSON.parse(await readFile(path, "utf8")).lessons.model.reflection).toContain("memory-only");
});

test("mobile and desktop layouts avoid overflow, maintain unique IDs, and focus the current lesson", async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/training/modern-sales?lesson=youtube");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (width === 1440) {
      const table = page.locator(".modern-evidence .training-table-wrap");
      expect(await table.evaluate(element => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
      await expect(page.locator(".modern-evidence tbody td").first()).toHaveCSS("font-size", "13px");
      await expect(page.locator(".modern-evidence thead th").last()).toHaveText("Reference / limitation");
    }
    const ids = await page.locator("[id]").evaluateAll(elements => elements.map(element => element.id));
    expect(new Set(ids).size).toBe(ids.length);
    await page.getByRole("link", { name: "Continue course", exact: false }).click();
    await expect(page.locator("#modern-lesson")).toBeInViewport();
    await chooseLesson(page, "instagram");
    await expect(page.locator("#modern-lesson-heading")).toBeFocused();
  }
});
