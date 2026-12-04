import { test, expect } from "@playwright/test";

test("provides an organization-specific login without public organization signup", async ({ page }) => {
  await page.goto("/org/studio/login", { waitUntil: "domcontentloaded" });
  await expect(page.getByText("Studio workspace / MEMBER ACCESS")).toBeVisible();
  await expect(page.getByText("Sign in to Studio workspace. Only invited members can access this organization.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeDisabled();
  await expect(page.getByRole("button", { name: "New here? Create an account" })).toHaveCount(0);
  await expect(page.getByText(/open the invitation link shared/i)).toBeVisible();
  const missing = await page.goto("/org/nonexistent/login", { waitUntil: "domcontentloaded" });
  expect(missing?.status()).toBe(404);
});

test("offers organization switching and honest preview user-management boundaries", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("socialdesk-region-v1", JSON.stringify({
    country_code: "IN", currency: "INR", locale: "en-IN", timezone: "Asia/Kolkata"
  })));
  await page.goto("/organizations", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "A place for every team." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Create your organization", exact: true })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Organization name", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Create & open workspace" })).toBeDisabled();
  await expect(page.getByRole("heading", { name: "Explore with sample data" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Open sample workspace" })).toBeDisabled();
  await expect(page.getByText(/24 fictional leads across eight countries/)).toBeVisible();
  await expect(page.getByText("You do not have organization access yet.")).toHaveCount(0);
  await page.getByRole("link", { name: /Studio workspace/ }).click();
  await page.getByRole("button", { name: "Users & access", exact: true }).click();
  await expect(page).toHaveURL(/\/org\/studio\?view=team$/);
  await expect(page.getByRole("heading", { name: "The right access. The right people." })).toBeVisible();
  await expect(page.getByRole("link", { name: "/org/studio/login", exact: true })).toHaveAttribute("href", "/org/studio/login");
  await expect(page.getByRole("button", { name: "Generate invitation link" })).toBeDisabled();
  await expect(page.getByText(/User management is unavailable in the local preview/)).toBeVisible();
  await page.getByRole("link", { name: "Switch organization", exact: true }).click();
  await expect(page).toHaveURL(/\/organizations$/);
});

test("keeps platform provisioning explicitly disabled without server configuration", async ({ page }) => {
  await page.goto("/platform", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Create a customer organization" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Create organization & owner invitation" })).toBeDisabled();
  await expect(page.getByText(/PLATFORM_ADMIN_USER_IDS/)).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("rejects malformed invitation links and explains unavailable real invitations", async ({ page }) => {
  const invalid = await page.goto("/invite/not-a-valid-token", { waitUntil: "domcontentloaded" });
  expect(invalid?.status()).toBe(404);
  await page.goto(`/invite/${"a".repeat(64)}`, { waitUntil: "domcontentloaded" });
  await expect(page.getByText(/This local preview cannot accept invitations/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeDisabled();
});

test("keeps organization user-management usable on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("socialdesk-region-v1", JSON.stringify({
    country_code: "GB", currency: "GBP", locale: "en-GB", timezone: "Europe/London"
  })));
  await page.goto("/org/studio?view=team", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Organization members" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("shows OAuth failures that return to organization selection", async ({ page }) => {
  await page.goto("/organizations?error=Account%20connection%20was%20declined.", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("alert").filter({ hasText: "Account connection was declined." })).toBeVisible();
});
