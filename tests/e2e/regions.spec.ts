import { test, expect } from "@playwright/test";

const selectableCountries = ["AU", "CA", "ID", "MY", "SG", "LK", "GB", "US"];

test("maps country currencies automatically and persists an international override", async ({ page }) => {
  await page.goto("/org/studio", { waitUntil: "domcontentloaded" });
  const country = page.getByLabel("Country or region");
  const currency = page.getByLabel("Default currency");
  for (const [code, expected, timezone] of [["SG", "SGD", "Asia/Singapore"], ["CA", "CAD", "America/Toronto"], ["GB", "GBP", "Europe/London"], ["MY", "MYR", "Asia/Kuala_Lumpur"], ["ID", "IDR", "Asia/Jakarta"], ["US", "USD", "America/New_York"], ["LK", "LKR", "Asia/Colombo"], ["AU", "AUD", "Australia/Sydney"]]) {
    await country.selectOption(code);
    await expect(currency).toHaveValue(expected);
    await expect(page.getByLabel("Operating timezone")).toHaveValue(timezone);
    await expect(currency.locator("optgroup").first().locator("option").first()).toHaveValue(expected);
  }
  expect(await country.locator("option:not([disabled])").evaluateAll(options => options.map(option => option.getAttribute("value")))).toEqual(selectableCountries);
  await country.selectOption("SG");
  await expect(currency.getByRole("option", { name: "SGD - Singapore Dollar", exact: true })).toHaveCount(1);
  await currency.selectOption("USD");
  await page.getByLabel("Operating timezone").selectOption("Asia/Singapore");
  await page.getByRole("button", { name: "Continue to workspace" }).click();
  await expect(page.getByLabel("Reporting currency")).toHaveValue("USD");
  await page.getByRole("button", { name: "Change country and regional preferences" }).click();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("Country or region")).toHaveValue("SG");
  await expect(page.getByLabel("Default currency")).toHaveValue("USD");
});

test("asks for country, persists preferences, and never relabels historical amounts", async ({ page }) => {
  await page.goto("/org/studio", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Where is your business based?" })).toBeVisible();
  expect(await page.getByLabel("Country or region").locator("option").count()).toBe(9);
  await expect(page.getByLabel("Country or region")).toHaveValue("");
  await page.getByLabel("Country or region").selectOption("SG");
  await expect(page.getByLabel("Default currency")).toHaveValue("SGD");
  await page.getByLabel("Operating timezone").selectOption("Asia/Singapore");
  await page.getByRole("button", { name: "Continue to workspace" }).click();
  await expect(page.getByLabel("Reporting currency")).toHaveValue("SGD");
  await page.getByRole("button", { name: "Add lead", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByLabel("Currency", { exact: true })).toHaveValue("SGD");
  await dialog.getByLabel("Full name").fill("Singapore Customer");
  await dialog.getByLabel("Deal value").fill("125000");
  await dialog.getByRole("button", { name: "Save lead" }).click();
  await expect(page.getByText(/SGD.*125,000\.00/).first()).toBeVisible();
  await page.getByRole("button", { name: "Change country and regional preferences" }).click();
  await page.getByLabel("Country or region").selectOption("GB");
  await page.getByLabel("Operating timezone").selectOption("Europe/London");
  await page.getByRole("button", { name: "Save regional preferences" }).click();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("Country or region")).toHaveValue("GB");
  await expect(page.getByLabel("Default currency")).toHaveValue("GBP");
  await page.getByRole("button", { name: /All leads/ }).click();
  await page.getByRole("textbox", { name: "Filter leads by name" }).fill("Singapore Customer");
  await expect(page.getByText(/SGD.*125,000\.00/)).toBeVisible();
  await page.getByRole("textbox", { name: "Filter leads by name" }).fill("Olivia Rhye");
  await expect(page.getByText(/USD.*4,800\.00/)).toBeVisible();
});

test("requires administrator-created username accounts instead of public email signup", async ({ page }) => {
  await page.goto("/login", { waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("Username", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Email address")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "New here? Create an account" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Forgot password?" }).click();
  await expect(page.getByRole("status")).toContainText("Contact your platform administrator");
});

test("preserves a legacy country until an explicit supported selection is saved", async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("socialdesk-region-v1")) localStorage.setItem("socialdesk-region-v1", JSON.stringify({
      country_code: "JP", currency: "JPY", locale: "ja-JP", timezone: "Asia/Tokyo"
    }));
  });
  await page.goto("/org/studio", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Change country and regional preferences" }).click();
  const country = page.getByLabel("Country or region");
  await expect(country).toHaveValue("");
  expect(await country.locator("option:not([disabled])").evaluateAll(options => options.map(option => option.getAttribute("value")))).toEqual(selectableCountries);
  await expect(page.getByText("Your current country is no longer available for selection. Choose a listed country before saving.")).toBeVisible();
  await expect(page.getByLabel("Default currency")).toHaveValue("JPY");
  await page.getByRole("button", { name: "Save regional preferences" }).click();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("socialdesk-region-v1")!).country_code)).toBe("JP");
  await country.selectOption("SG");
  await page.getByLabel("Operating timezone").selectOption("Asia/Singapore");
  await page.getByRole("button", { name: "Save regional preferences" }).click();
  await expect(page.getByText("Regional preferences saved.", { exact: true })).toBeVisible();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("Country or region")).toHaveValue("SG");
  await expect(page.getByLabel("Default currency")).toHaveValue("SGD");
});

test("keeps country onboarding usable on mobile with a country-based default timezone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/org/studio", { waitUntil: "domcontentloaded" });
  await page.getByLabel("Country or region").selectOption("CA");
  await expect(page.getByLabel("Default currency")).toHaveValue("CAD");
  await expect(page.getByLabel("Operating timezone")).toHaveValue("America/Toronto");
  await expect(page.getByLabel("Operating timezone")).toHaveAccessibleDescription(/Default for Canada: America\/Toronto/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("button", { name: "Continue to workspace" }).click();
  await expect(page.getByLabel("Reporting currency")).toHaveValue("CAD");
});

test("preserves a timezone override across saves and reloads, and resets it only when country changes", async ({ page }) => {
  await page.goto("/org/studio", { waitUntil: "domcontentloaded" });
  await page.getByLabel("Country or region").selectOption("CA");
  await expect(page.getByLabel("Operating timezone")).toHaveValue("America/Toronto");
  await page.getByLabel("Operating timezone").selectOption("America/Vancouver");
  await page.getByRole("button", { name: "Continue to workspace" }).click();
  await page.getByRole("button", { name: "Change country and regional preferences" }).click();
  await expect(page.getByLabel("Operating timezone")).toHaveValue("America/Vancouver");
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("Operating timezone")).toHaveValue("America/Vancouver");
  await page.getByLabel("Default currency").selectOption("USD");
  await page.getByRole("button", { name: "Save regional preferences" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Regional preferences saved." })).toBeVisible();
  await expect(page.getByLabel("Operating timezone")).toHaveValue("America/Vancouver");
  await page.getByLabel("Country or region").selectOption("US");
  await expect(page.getByLabel("Operating timezone")).toHaveValue("America/New_York");
  await expect(page.getByLabel("Default currency")).toHaveValue("USD");
});
