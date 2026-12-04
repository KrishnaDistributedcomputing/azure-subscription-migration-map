import { test, expect } from "@playwright/test";

test("public landing has licensed photography, accessible navigation and honest calls to action", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Small batches. Big possibilities./ })).toBeVisible();
  await expect(page.locator(".food-preview-cover").getByRole("img", { name: "Flour-dusted sourdough loaf on a wooden board" })).toBeVisible();
  await expect(page.getByText("An interactive concept. No live orders, payments, or messages.")).toBeVisible();
  await expect(page.locator(".food-source-note")).toHaveText("Six original planning themes for independent food businesses. Explore at your own pace.");
  await expect(page.locator("#field-notes a")).toHaveCount(6);
  for (const link of await page.locator("#field-notes a").all()) {
    await expect(link).toHaveAttribute("href", /^\/demo\?tab=/);
  }
  await page.getByRole("link", { name: "Try the demo", exact: false }).click();
  await expect(page).toHaveURL(/\/demo$/);
  await expect(page.getByRole("heading", { name: "Your demo basket" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Open CRM" })).toHaveAttribute("href", "/organizations");
});

test("photographic showcase switches products, loads local images, and supports an accessible quick view", async ({ page }) => {
  await page.goto("/");
  const showcase = page.locator(".food-photo-showcase");
  for (const [label, alt] of [
    ["Bread", "Flour-dusted sourdough loaf on a wooden board"],
    ["Buns", "Fresh cinnamon rolls with creamy icing"],
    ["Cookies", "Chocolate chunk cookies on a wooden cutting board"]
  ]) {
    await showcase.getByRole("button", { name: label, exact: true }).click();
    await expect(showcase.getByRole("button", { name: label, exact: true })).toHaveAttribute("aria-pressed", "true");
    const photo = showcase.getByRole("img", { name: alt });
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate(image => image instanceof HTMLImageElement ? image.naturalWidth : 0)).toBeGreaterThan(0);
    await expect(photo).toHaveAttribute("src", /%2F_next%2Fstatic%2F(?:immutable%2F)?media%2F/);
  }
  await showcase.getByRole("button", { name: "View product details" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { name: "Chocolate chunk cookies" })).toBeVisible();
  await expect(dialog.getByRole("link", { name: "CC0 1.0" })).toHaveAttribute("href", "https://creativecommons.org/publicdomain/zero/1.0/");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(showcase.getByRole("button", { name: "View product details" })).toBeFocused();
  await page.locator(".food-photo-credits summary").click();
  await expect(page.locator(".food-photo-credits")).toContainText("Anasuyas");
  await expect(page.locator(".food-photo-credits")).toContainText("Pannet");
  await expect(page.locator(".food-photo-credits")).toContainText("Mshuang2");
});

test("landing playground connects stock, preparation, packing and insights without mutation requests", async ({ page }) => {
  const mutations: string[] = [];
  page.on("request", request => { if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method())) mutations.push(request.url()); });
  await page.goto("/");
  const playground = page.getByRole("region", { name: "Interactive bakery playground" });
  await playground.getByLabel("Playground quantity for The everyday sourdough").fill("2");
  await playground.getByLabel("Playground quantity for Chocolate chunk cookies").fill("1");
  await playground.getByLabel("Apply sample 10% discount").check();
  await expect(playground.locator(".food-basket-total")).toContainText("$34.20");
  await playground.getByRole("button", { name: "Place practice order" }).click();
  await expect(playground.locator(".food-play-feedback")).toContainText("DEMO-1004");
  await expect(playground.locator(".food-play-card").filter({ hasText: "The everyday sourdough" })).toContainText("13 left in this demo");
  await expect(playground.locator(".food-play-stats")).toContainText("$120.20");
  await playground.getByRole("button", { name: "Pack the batch" }).click();
  await expect(playground.locator(".food-data-row").filter({ hasText: "The everyday sourdough" })).toContainText("5 units");
  const packing = playground.locator(".food-packing-row").filter({ hasText: "DEMO-1004" });
  await packing.getByRole("button", { name: "Mark packed" }).click();
  await packing.getByRole("button", { name: "Mark collected" }).click();
  await expect(packing).toHaveCount(0);
  await playground.getByRole("button", { name: "See the numbers" }).click();
  await expect(playground.getByRole("progressbar", { name: "Playground units ordered for The everyday sourdough" })).toHaveAttribute("value", "5");
  await expect(playground.locator(".food-data-row").filter({ hasText: "Average sample order" })).toContainText("$30.05");
  expect(mutations).toEqual([]);
  await page.reload();
  await expect(playground.locator(".food-play-stats")).toContainText("$86.00");
});

test("playground preserves drop gates, exact stock thresholds, and pickup capacity", async ({ page }) => {
  await page.goto("/");
  const playground = page.getByRole("region", { name: "Interactive bakery playground" });
  await playground.getByRole("button", { name: "Pause sample drop" }).click();
  await expect(playground.getByLabel("Playground quantity for The everyday sourdough")).toBeDisabled();
  await playground.getByRole("button", { name: "Place practice order" }).click();
  await expect(playground.getByRole("alert")).toContainText("Open the simulated drop");
  await playground.getByRole("button", { name: "Open sample drop" }).click();
  await playground.getByLabel("Playground quantity for The everyday sourdough").fill("16");
  await playground.getByRole("button", { name: "Place practice order" }).click();
  await expect(playground.getByRole("alert")).toContainText("Not enough sample stock");
  await playground.getByLabel("Playground quantity for The everyday sourdough").fill("15");
  await playground.getByRole("button", { name: "Place practice order" }).click();
  await expect(playground.getByLabel("Playground quantity for The everyday sourdough")).toBeDisabled();
  for (let i = 0; i < 5; i++) {
    await playground.getByRole("button", { name: "Add one Brown butter morning buns" }).click();
    await playground.getByRole("button", { name: "Place practice order" }).click();
  }
  await playground.getByRole("button", { name: "Add one Brown butter morning buns" }).click();
  await playground.getByRole("button", { name: "Place practice order" }).click();
  await expect(playground.getByRole("alert")).toContainText("pickup window is full");
  await playground.getByLabel("Playground pickup window").selectOption({ index: 1 });
  await playground.getByRole("button", { name: "Place practice order" }).click();
  await expect(playground.locator(".food-play-feedback")).toContainText("DEMO-1010");
});

test("guided walkthrough, marketing preview, calculator and FAQ search are functional", async ({ page }) => {
  await page.goto("/");
  const playground = page.getByRole("region", { name: "Interactive bakery playground" });
  await playground.getByRole("button", { name: "Start guided tour" }).click();
  await expect(playground.locator(".food-guide")).toContainText("Step 1 of 4");
  for (let step = 2; step <= 4; step++) {
    await playground.getByRole("button", { name: "Next step" }).click();
    await expect(playground.locator(".food-guide")).toContainText(`Step ${step} of 4`);
  }
  await playground.getByLabel("Playground announcement").fill("A fictional weekend batch.");
  await playground.getByRole("button", { name: "Preview practice announcement" }).click();
  await expect(playground.locator(".food-message-preview")).toContainText("NOT SENT");
  await expect(playground.locator(".food-message-preview")).toContainText("A fictional weekend batch.");
  await playground.getByRole("button", { name: "See the numbers" }).click();
  await playground.getByRole("button", { name: "Preview a text" }).click();
  await expect(playground.getByLabel("Playground announcement")).toHaveValue("A fictional weekend batch.");
  await playground.getByRole("button", { name: "Finish tour" }).click();
  await expect(playground.locator(".food-guide")).toHaveCount(0);
  await playground.getByRole("button", { name: "Reset playground", exact: true }).click();
  await playground.getByRole("button", { name: "Confirm reset playground" }).click();
  await expect(playground.locator(".food-play-stats")).toContainText("$86.00");
  await expect(playground.getByRole("button", { name: "Shop the drop" })).toHaveAttribute("aria-pressed", "true");
  const calculator = page.getByRole("region", { name: "Illustrative batch calculator" });
  await expect(calculator.locator(".food-projection")).toContainText("$216.00");
  await calculator.getByLabel("Sample batch size").focus();
  await page.keyboard.press("End");
  await calculator.getByLabel("Expected sell-through").focus();
  await page.keyboard.press("Home");
  await expect(calculator.locator(".food-projection>div").nth(0)).toHaveText("Projected units sold0");
  await expect(calculator.locator(".food-projection>div").nth(1)).toHaveText("Units remaining100");
  await page.keyboard.press("End");
  await calculator.getByRole("button", { name: "Cookies" }).click();
  await expect(calculator.locator(".food-projection")).toContainText("$1,400.00");
  const faq = page.getByRole("region", { name: "Frequently asked questions" });
  await faq.getByLabel("Search questions").fill("photos");
  await expect(faq.locator("details")).toHaveCount(1);
  await expect(faq.getByText("The food photographs are openly licensed images", { exact: false })).toBeVisible();
  await faq.getByLabel("Search questions").fill("photographs");
  await expect(faq.locator("details")).toHaveCount(1);
  await faq.getByLabel("Search questions").fill("nothing-matchable-123");
  await expect(faq.getByRole("status")).toContainText("No questions match");
  await faq.getByRole("button", { name: "Clear search" }).click();
  await expect(faq.locator("details")).toHaveCount(7);
});

test("new landing controls remain usable on narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const playground = page.getByRole("region", { name: "Interactive bakery playground" });
  for (const name of ["Shop the drop", "Pack the batch", "See the numbers", "Preview a text"]) {
    await playground.getByRole("button", { name }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await playground.getByRole("button", { name: "Shop the drop" }).click();
  await playground.getByRole("button", { name: "Add one The everyday sourdough" }).click();
  await expect(playground.getByLabel("Playground quantity for The everyday sourdough")).toHaveValue("1");
  await playground.getByRole("button", { name: "Place practice order" }).click();
  await expect(playground.locator(".food-play-stats")).toContainText("$98.00");
  await page.getByRole("group", { name: "Preview a sample product" }).getByRole("button", { name: "Buns" }).click();
  await page.getByRole("button", { name: "View product details" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("button", { name: "Close dialog" }).click();
});

test("demo order updates stock, orders, kitchen and insights without commerce API calls", async ({ page }) => {
  const mutations: string[] = [];
  page.on("request", request => { if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method())) mutations.push(request.url()); });
  await page.goto("/demo");
  await page.getByLabel("Quantity for The everyday sourdough").fill("2");
  await page.getByLabel("Quantity for Chocolate chunk cookies").fill("1");
  await page.getByLabel("Demo discount code").fill("LOCAL10");
  await page.getByRole("button", { name: "Apply demo discount" }).click();
  await expect(page.locator(".food-basket-total")).toContainText("$34.20");
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await expect(page.getByRole("status")).toContainText("DEMO-1004");
  await expect(page.getByRole("article").filter({ hasText: "The everyday sourdough" })).toContainText("13 left in demo");
  await page.getByRole("button", { name: "Orders", exact: false }).click();
  await expect(page.getByText("DEMO-1004", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Kitchen", exact: true }).click();
  const packing = page.locator(".food-packing-row").filter({ hasText: "DEMO-1004" });
  await packing.getByRole("button", { name: "Mark packed" }).click();
  await packing.getByRole("button", { name: "Mark collected" }).click();
  await expect(packing).toHaveCount(0);
  await page.getByRole("button", { name: "Insights", exact: true }).click();
  await expect(page.locator(".food-demo-stats")).toContainText("$120.20");
  expect(mutations).toEqual([]);
  await page.reload();
  await expect(page.locator(".food-demo-stats")).toContainText("$86.00");
});

test("drop lifecycle, sold-out stock, waitlist and simulated consent respect their boundaries", async ({ page }) => {
  await page.goto("/demo?tab=drops");
  await page.getByLabel("Simulated ordering status").selectOption("closed");
  await page.getByRole("button", { name: "Storefront", exact: true }).click();
  await expect(page.getByLabel("Quantity for The everyday sourdough")).toBeDisabled();
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Open the simulated drop" })).toBeVisible();
  await page.getByRole("button", { name: "Drops", exact: true }).click();
  await page.getByLabel("Simulated ordering status").selectOption("open");
  await page.getByRole("button", { name: "Storefront", exact: true }).click();
  await page.getByLabel("Quantity for The everyday sourdough").fill("15");
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await page.getByRole("button", { name: "Join demo waitlist" }).click();
  await expect(page.getByRole("status")).toContainText("No contact details collected");
  await expect(page.getByRole("button", { name: "Try subscribing" })).toBeDisabled();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Try subscribing" }).click();
  await expect(page.getByText("129 fictional subscribers.", { exact: false })).toBeVisible();
});

test("brand, marketing and reset are editable but cannot send or save real commerce", async ({ page }) => {
  await page.goto("/demo?tab=brand");
  await page.getByLabel("Sample business name").fill("Orchard Kitchen");
  await page.getByRole("button", { name: "Update demo brand" }).click();
  await page.getByRole("button", { name: "Storefront", exact: true }).click();
  await expect(page.locator(".food-shop-wordmark")).toHaveText("Orchard Kitchen");
  await page.getByRole("button", { name: "Marketing", exact: true }).click();
  await page.getByLabel("Sample announcement").fill("A fictional Saturday menu.");
  await page.getByRole("button", { name: "Preview announcement" }).click();
  await expect(page.locator(".food-message-preview")).toContainText("NOT SENT");
  await page.getByRole("button", { name: "Add planning idea" }).click();
  await expect(page.getByRole("button", { name: "Remove Neighborhood poster" })).toBeVisible();
  await page.getByRole("button", { name: "Reset demo", exact: true }).click();
  await page.getByRole("button", { name: "Confirm reset demo" }).click();
  await expect(page.locator(".food-demo-business")).toContainText("Sunday & Slow");
  await expect(page.locator(".food-message-preview")).toHaveCount(0);
});

test("landing and every food-demo section work on mobile without page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("link", { name: "Take a little look" }).click();
  for (const section of ["Storefront", "Your brand", "Drops", "Orders", "Kitchen", "Insights", "Marketing", "Loyalty"]) {
    const button = page.getByRole("button", { name: section === "Orders" ? /^Orders/ : section, exact: section !== "Orders" });
    await button.click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(section);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
