import { test, expect } from "@playwright/test";

test("main-page feedback is public, explicit, and confirms a saved response", async ({ page }) => {
  let payload: Record<string, unknown> | undefined;
  await page.route("**/api/feedback", route => {
    payload = route.request().postDataJSON();
    return route.fulfill({ status: 201, json: { id: "40000000-0000-4000-8000-000000000001" } });
  });
  await page.goto("/");
  const launcher = page.getByRole("button", { name: "Give feedback", exact: true });
  await expect(launcher).toBeVisible();
  expect(payload).toBeUndefined();
  await launcher.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("SocialDesk itself");
  await expect(dialog.getByLabel(/email|phone|username/i)).toHaveCount(0);
  await dialog.getByLabel("Would you buy SocialDesk?").selectOption("yes");
  await dialog.getByLabel("Maximum price you would be comfortable paying").fill("25");
  await dialog.getByRole("combobox", { name: "Currency", exact: true }).selectOption("CAD");
  await dialog.getByLabel("Price basis").selectOption("annual");
  await dialog.getByLabel("Your feedback or suggestions").fill("A simple workflow would help.");
  await dialog.getByLabel(/I agree to save this response/).check();
  await dialog.getByRole("button", { name: "Save feedback", exact: true }).click();
  await expect(dialog.getByText("Your feedback is saved.", { exact: true })).toBeVisible();
  expect(payload).toMatchObject({ interest: "yes", amount: 25, currency: "CAD", billing_period: "annual", comments: "A simple workflow would help.", consent: true, website: "" });
  expect(payload?.request_id).toMatch(/^[a-f0-9-]{36}$/);
  await dialog.getByRole("button", { name: "Done", exact: true }).click();
  await expect(launcher).toBeFocused();
});

for (const interest of ["maybe", "free_only", "no"]) test(`unpriced ${interest} feedback stays null and requires consent`, async ({ page }) => {
  let payload: Record<string, unknown> | undefined;
  await page.route("**/api/feedback", route => { payload = route.request().postDataJSON(); return route.fulfill({ status: 201, json: { id: "40000000-0000-4000-8000-000000000002" } }); });
  await page.goto("/");
  await page.getByRole("button", { name: "Give feedback", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Would you buy SocialDesk?").selectOption(interest);
  if (interest !== "maybe") await expect(dialog.getByLabel("Maximum price you would be comfortable paying")).toHaveCount(0);
  await dialog.getByRole("button", { name: "Save feedback", exact: true }).click();
  expect(payload).toBeUndefined();
  await dialog.getByLabel(/I agree to save this response/).check();
  await dialog.getByRole("button", { name: "Save feedback", exact: true }).click();
  await expect(dialog.getByText("Your feedback is saved.", { exact: true })).toBeVisible();
  expect(payload).toMatchObject({ interest, amount: null, consent: true });
});

test("storage errors stay visible and unchanged retries reuse their submission ID", async ({ page }) => {
  const requests: Record<string, unknown>[] = [];
  await page.route("**/api/feedback", route => {
    requests.push(route.request().postDataJSON());
    return route.fulfill(requests.length === 1 ? { status: 503, json: { error: "Feedback storage is temporarily unavailable." } } : { status: 201, json: { id: "40000000-0000-4000-8000-000000000003" } });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Give feedback", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Would you buy SocialDesk?").selectOption("yes");
  await dialog.getByLabel("Maximum price you would be comfortable paying").fill("15");
  await dialog.getByLabel(/I agree to save this response/).check();
  await dialog.getByRole("button", { name: "Save feedback", exact: true }).click();
  await expect(dialog.getByRole("alert")).toContainText("temporarily unavailable");
  await expect(dialog.getByText("Your feedback is saved.", { exact: true })).toHaveCount(0);
  await dialog.getByRole("button", { name: "Save feedback", exact: true }).click();
  await expect(dialog.getByText("Your feedback is saved.", { exact: true })).toBeVisible();
  expect(requests).toHaveLength(2); expect(requests[0].request_id).toBe(requests[1].request_id);
});

test("feedback dialog fits mobile and restores focus on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const launcher = page.getByRole("button", { name: "Give feedback", exact: true });
  await launcher.click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Would you buy SocialDesk?").selectOption("yes");
  await dialog.getByRole("combobox", { name: "Currency", exact: true }).selectOption("JPY");
  await expect(dialog.getByLabel("Maximum price you would be comfortable paying")).toHaveAttribute("step", "1");
  expect(await dialog.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await dialog.getByRole("button", { name: "Save feedback", exact: true }).scrollIntoViewIfNeeded();
  await expect(dialog.getByRole("button", { name: "Save feedback", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0); await expect(launcher).toBeFocused();
});
