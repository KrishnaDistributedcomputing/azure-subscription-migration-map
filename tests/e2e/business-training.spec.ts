import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { trainingLessons, trainingStorageKey } from "../../src/lib/business-training";

test("homepage links to a public learning area with all fifteen lessons and 28 platform references", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Website navigation" }).getByRole("link", { name: "Training", exact: true })).toHaveAttribute("href", "/training");
  await page.locator("#training").getByRole("link", { name: "Start learning" }).click();
  await expect(page).toHaveURL(/\/training/);
  await expect(page.getByRole("heading", { name: "Small lessons. Stronger businesses." })).toBeVisible();
  await expect(page.locator(".training-syllabus button")).toHaveCount(15);
  const platforms = new Set<string>();
  for (const lesson of trainingLessons.filter(lesson => lesson.goal)) {
    await page.locator(".training-syllabus button").filter({ hasText: lesson.title }).click();
    await expect(page.locator("#lesson-heading")).toHaveText(lesson.title);
    for (const name of await page.locator(".training-platforms summary").allTextContents()) platforms.add(name.split("  ")[0]);
    await expect(page.locator(".training-question")).toHaveCount(3);
  }
  expect(platforms.size).toBe(28);
});

test("practice plus a passed check completes a lesson and restores on refresh", async ({ page }) => {
  await page.goto("/training?lesson=demand");
  await page.getByRole("button", { name: "Check my answers" }).click();
  await expect(page.locator(".training-quiz .training-error")).toContainText("Answer all three");
  await page.locator("#training-reflection").fill("Fictional test: track unmet demand, supplier lead time, cash limits, and spoilage for a week.");
  await page.getByRole("checkbox", { name: "I have reviewed my answer" }).check();
  const lesson = trainingLessons[0];
  for (const [i, question] of lesson.quiz.entries()) await page.locator(".training-question").nth(i).getByRole("radio").nth(question.answer).check();
  await page.getByRole("button", { name: "Check my answers" }).click();
  await expect(page.getByTestId("training-completed")).toHaveText("1 of 15 lessons complete");
  await page.reload();
  await expect(page.getByTestId("training-completed")).toHaveText("1 of 15 lessons complete");
  await expect(page.locator("#training-reflection")).toHaveValue(/Fictional test:/);
  await expect(page.getByRole("checkbox", { name: "I have reviewed my answer" })).toBeChecked();
  await page.locator(".training-question").first().getByRole("radio").nth(0).check();
  await expect(page.getByTestId("training-completed")).toHaveText("0 of 15 lessons complete");
  await page.getByRole("button", { name: "Check my answers" }).click();
  await expect(page.locator(".training-quiz-result")).toContainText("2 of 3 correct");
});

test("stock and cost worksheets restore edited inputs and exact results", async ({ page }) => {
  await page.goto("/training");
  await expect(page.getByRole("region", { name: "Stock analysis" })).toContainText("190 units");
  await page.getByLabel("Chosen safety stock (units)").fill("20");
  await page.getByRole("button", { name: "Review and save stock worksheet" }).click();
  await expect(page.getByRole("region", { name: "Stock analysis" })).toContainText("75 units");
  await page.getByRole("tab", { name: "Cost lab" }).click();
  await page.getByLabel("Load an example").selectOption("acquired");
  await page.getByRole("button", { name: "Calculate and save cost worksheet" }).click();
  await expect(page.getByTestId("training-contribution")).toHaveText("$1,817.00");
  await page.reload();
  await expect(page.getByLabel("Chosen safety stock (units)")).toHaveValue("20");
  await page.getByRole("tab", { name: "Cost lab" }).click();
  await expect(page.getByLabel("Original orders in this month", { exact: true })).toHaveValue("100");
  await expect(page.getByLabel("Orders subject to acquisition commission", { exact: true })).toHaveValue("100");
  await expect(page.getByTestId("training-contribution")).toHaveText("$1,817.00");
  await page.getByLabel("Full-price refunded orders").fill("101");
  await page.getByRole("button", { name: "Calculate and save cost worksheet" }).click();
  await expect(page.locator("#cost-lab .training-error")).toContainText("cannot exceed original orders");
});

test("plan comparisons support keyboard tabs and show rounding ties without sales promises", async ({ page }) => {
  await page.goto("/training");
  await page.getByRole("tab", { name: "Stock worksheet" }).focus();
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "Plan comparison" })).toBeFocused();
  await expect(page.getByRole("tab", { name: "Plan comparison" })).toHaveAttribute("aria-selected", "true");
  await page.getByLabel("Monthly sales subject to platform fees (USD)").fill("3500.00");
  await page.getByRole("button", { name: "Compare supplied plan assumptions" }).click();
  await expect(page.locator("#plan-lab .training-best")).toHaveCount(2);
  await expect(page.locator("#plan-lab")).toContainText("Not a live quote");
  await page.keyboard.press("Shift+Tab");
});

test("unreadable progress is preserved and scoped reset requires confirmation", async ({ page }) => {
  await page.goto("/training");
  await page.evaluate(key => { localStorage.setItem(key, "{broken"); localStorage.setItem("training-test-unrelated", "keep"); }, trainingStorageKey);
  await page.reload();
  await expect(page.locator(".training-device-panel .training-error")).toContainText("not been overwritten");
  await expect(page.locator("#training-reflection")).toBeDisabled();
  page.once("dialog", dialog => dialog.dismiss());
  await page.getByRole("button", { name: "Clear training data" }).click();
  expect(await page.evaluate(key => localStorage.getItem(key), trainingStorageKey)).toBe("{broken");
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Clear training data" }).click();
  await expect(page.locator("#training-reflection")).toBeEnabled();
  expect(await page.evaluate(() => localStorage.getItem("training-test-unrelated"))).toBe("keep");
});

test("quota failure is visible and backup contains current memory work", async ({ page }) => {
  await page.goto("/training");
  await page.evaluate(key => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw new DOMException("Training quota exhausted", "QuotaExceededError");
      original.call(this, name, value);
    };
  }, trainingStorageKey);
  await page.locator("#training-reflection").fill("Fictional practice answer that remains only in memory because storage is full.");
  await expect(page.locator(".training-device-panel .training-error")).toContainText("could not be saved");
  const downloadEvent = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download backup" }).click();
  const download = await downloadEvent;
  const path = await download.path();
  if (!path) throw new Error("Training backup was not downloaded.");
  expect(JSON.parse(await readFile(path, "utf8")).lessons.demand.reflection).toContain("only in memory");
});

test("full self-study completion has an honest final project and no mutation requests", async ({ page }) => {
  test.setTimeout(90000);
  const mutations: string[] = [];
  const errors: string[] = [];
  page.on("request", request => { if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method())) mutations.push(request.url()); });
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/training");
  for (const lesson of trainingLessons) {
    await page.locator(".training-syllabus button").filter({ hasText: lesson.title }).click();
    await page.locator("#training-reflection").fill(`${lesson.practice} Fictional self-study answer: use the rubric, document assumptions, and review one small test.`);
    await page.getByRole("checkbox", { name: "I have reviewed my answer" }).check();
    for (const [i, question] of lesson.quiz.entries()) await page.locator(".training-question").nth(i).getByRole("radio").nth(question.answer).check();
    await page.getByRole("button", { name: "Check my answers" }).click();
  }
  await expect(page.getByTestId("training-completed")).toHaveText("15 of 15 lessons complete");
  await expect(page.getByRole("region", { name: "Course completion" })).toContainText("not an accredited award");
  expect(mutations).toEqual([]);
  expect(errors).toEqual([]);
});

test("unknown lesson links and narrow screens remain accessible without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/training?lesson=unknown");
  await expect(page.locator(".training-link-warning")).toContainText("Unknown or ambiguous lesson link");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("link", { name: "Continue learning", exact: true }).click();
  await expect.poll(() => page.locator("#lesson").evaluate(element => element.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
  await expect.poll(() => page.locator("#lesson").evaluate(element => element.getBoundingClientRect().top)).toBeLessThan(50);
  const names = await page.locator("[id]").evaluateAll(elements => elements.map(element => element.id));
  expect(new Set(names).size).toBe(names.length);
  await page.getByRole("tab", { name: "Cost lab" }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
