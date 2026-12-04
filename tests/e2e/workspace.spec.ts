import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/org/studio", { waitUntil: "domcontentloaded" });
  await page.getByLabel("Country or region").selectOption("US");
  await page.getByLabel("Operating timezone").selectOption("America/New_York");
  await page.getByRole("button", { name: "Continue to workspace" }).click();
  await expect(page.locator(".section-title").filter({ hasText: "Business overview" })).toBeVisible();
});

test("adds, edits, persists, and deletes a lead", async ({ page }) => {
  await page.getByRole("button", { name: "Add lead", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Full name").fill("Test Customer");
  await dialog.getByLabel("Company", { exact: true }).fill("Test Company");
  await dialog.getByLabel("Email", { exact: true }).fill("customer@example.com");
  await dialog.getByLabel("Deal value").fill("4500");
  await dialog.getByLabel("Next follow-up").fill(new Date().toISOString().slice(0, 10));
  await dialog.getByRole("button", { name: "Save lead" }).click();
  await expect(dialog).not.toBeVisible();
  await page.getByRole("button", { name: /All leads/ }).click();
  await page.getByRole("textbox", { name: "Filter leads by name" }).fill("Test Customer");
  await expect(page.getByText("Test Customer", { exact: true })).toBeVisible();
  await page.getByLabel("Stage for Test Customer").selectOption("proposal");
  await page.reload();
  await page.getByRole("textbox", { name: "Filter leads by name" }).fill("Test Customer");
  await expect(page.getByLabel("Stage for Test Customer")).toHaveValue("proposal");
  await page.getByRole("button", { name: "Open Test Customer" }).click();
  await dialog.getByLabel("Relationship notes").fill("Send the proposal on Monday.");
  await dialog.getByRole("button", { name: "Save lead" }).click();
  await page.getByRole("button", { name: "Open Test Customer" }).click();
  await expect(dialog.getByLabel("Relationship notes")).toHaveValue("Send the proposal on Monday.");
  await dialog.getByRole("button", { name: "Delete lead", exact: true }).click();
  await dialog.getByRole("button", { name: "Confirm deletion" }).click();
  await expect(page.getByText("A fresh start for new connections.")).toBeVisible();
});

test("filters, exports CSV, moves pipeline stages, and completes follow-ups", async ({ page }) => {
  await page.getByRole("button", { name: /All leads/ }).click();
  await page.getByLabel("Filter platform").selectOption("tiktok");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export", exact: true }).click();
  expect((await download).suggestedFilename()).toMatch(/socialdesk-leads-.*\.csv/);
  await page.getByLabel("Filter platform").selectOption("all");
  await page.getByRole("button", { name: "Pipeline", exact: true }).click();
  await page.getByLabel("Stage for Olivia Rhye").selectOption("proposal");
  await expect(page.locator(".column-proposal").getByRole("button", { name: "Olivia Rhye", exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Follow-ups/ }).first().click();
  await page.getByRole("button", { name: "Complete follow-up for Olivia Rhye" }).click();
  await expect(page.getByRole("button", { name: "Complete follow-up for Olivia Rhye" })).toHaveCount(0);
});

test("does not simulate successful platform connections or keys", async ({ page, request }) => {
  await page.getByRole("button", { name: "Connections", exact: true }).click();
  await page.getByRole("button", { name: "Connect account", exact: true }).first().click();
  await expect(page.getByRole("alert").filter({ hasText: "Connect Supabase" })).toBeVisible();
  await expect(page.getByText("Not connected", { exact: true })).toHaveCount(2);
  await page.getByLabel("Key label").fill("Test connector");
  await page.getByRole("button", { name: "Create key" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "configured Supabase" })).toBeVisible();
  const response = await request.post("/api/integrations/leads", { data: { leads: [] } });
  expect(response.status()).toBe(401);
});

test("responds on mobile without horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("button", { name: /All leads/ }).click();
  await expect(page.getByRole("heading", { name: "All leads", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
