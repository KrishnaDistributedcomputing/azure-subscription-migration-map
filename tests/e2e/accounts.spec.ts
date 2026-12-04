import { expect, test } from "@playwright/test";

test("uses username/password without public signup or email recovery", async ({ page }) => {
  const emailRequests: string[] = [];
  page.on("request", request => { if (/\/auth\/v1\/(signup|recover)/.test(request.url())) emailRequests.push(request.url()); });
  await page.goto("/login", { waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("Username", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Username", { exact: true })).toHaveAccessibleDescription(/No spaces, dots, or email addresses/);
  await expect(page.getByLabel("Password", { exact: true })).toHaveAttribute("type", "password");
  await expect(page.locator('input[type="email"]')).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Create account/ })).toHaveCount(0);
  await page.getByRole("button", { name: "Forgot password?" }).click();
  await expect(page.getByRole("status")).toContainText("Password-reset emails are not used.");
  expect(emailRequests).toEqual([]);
});

test("provides honest administrator account controls and requires the current password for changes", async ({ page }) => {
  await page.goto("/platform", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("button", { name: "Create username account" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Reset password", exact: true })).toBeDisabled();
  await expect(page.getByLabel("Initial password")).toHaveAttribute("type", "password");
  await expect(page.getByLabel("Replacement password")).toHaveAttribute("type", "password");
  await expect(page.locator('input[type="email"]')).toHaveCount(0);
  await page.goto("/reset-password", { waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("Current password", { exact: true })).toHaveAttribute("required", "");
  await expect(page.getByLabel("New password", { exact: true })).toHaveAttribute("required", "");
  await expect(page.getByLabel("Confirm new password", { exact: true })).toHaveAttribute("required", "");
});

test("suggests fun names without creating accounts or changing password-reset targets", async ({ page }) => {
  const creations: string[] = [];
  page.on("request", request => { if (request.method() === "POST" && request.url().endsWith("/api/accounts")) creations.push(request.url()); });
  await page.goto("/platform", { waitUntil: "domcontentloaded" });
  const create = page.locator("section").filter({ has: page.getByRole("heading", { name: "Create a user account", exact: true }) });
  const reset = page.locator("section").filter({ has: page.getByRole("heading", { name: "Reset an account password", exact: true }) });
  await create.getByRole("button", { name: "Suggest fun username" }).click();
  await expect(create.getByLabel("Username", { exact: true })).toHaveValue(/^[a-z0-9][a-z0-9_]*_[0-9]{6}$/);
  await expect(reset.getByLabel("Username", { exact: true })).toHaveValue("");
  await expect(reset.getByRole("button", { name: "Suggest fun username" })).toHaveCount(0);
  await expect(create.getByRole("button", { name: "Create username account" })).toBeDisabled();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(create.getByRole("button", { name: "Suggest fun username" })).toBeVisible();
  const usernameBottom = await create.getByLabel("Username", { exact: true }).evaluate(input => input.getBoundingClientRect().bottom);
  const passwordTop = await create.getByLabel("Initial password").evaluate(input => input.getBoundingClientRect().top);
  expect(passwordTop).toBeGreaterThan(usernameBottom);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  expect(creations).toEqual([]);
});

test("uses professional organization names for new admin and owner suggestions", async ({ page }) => {
  const creations: string[] = [];
  page.on("request", request => { if (request.method() === "POST" && request.url().endsWith("/api/accounts")) creations.push(request.url()); });
  await page.addInitScript(() => localStorage.setItem("socialdesk-region-v1", JSON.stringify({
    country_code: "SG", currency: "SGD", locale: "en-SG", timezone: "Asia/Singapore"
  })));
  await page.goto("/org/studio?view=team", { waitUntil: "domcontentloaded" });
  const create = page.locator("section").filter({ has: page.getByRole("heading", { name: "Create a user account", exact: true }) });
  await create.getByRole("button", { name: "Suggest fun username" }).click();
  await create.getByLabel("New account role").selectOption("admin");
  await expect(create.getByLabel("Username", { exact: true })).toHaveValue(/^studio_workspace_admin_[0-9]{6}$/);
  await expect(create.getByRole("button", { name: "Suggest admin username" })).toBeVisible();
  const adminName = await create.getByLabel("Username", { exact: true }).inputValue();
  await create.getByLabel("New account role").selectOption("owner");
  await expect(create.getByLabel("Username", { exact: true })).toHaveValue(adminName);
  await create.getByLabel("New account role").selectOption("viewer");
  await expect(create.getByRole("button", { name: "Suggest fun username" })).toBeVisible();
  await create.getByLabel("New account role").selectOption("admin");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(create.getByRole("button", { name: "Suggest admin username" })).toBeVisible();
  await expect(create.getByRole("button", { name: "Create account & invitation" })).toBeDisabled();
  expect(creations).toEqual([]);
});
