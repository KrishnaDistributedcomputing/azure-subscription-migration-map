import { test, expect } from "@playwright/test";

test("landing previews business categories and social styles with useful deep links", async ({ page }) => {
  await page.goto("/");
  const showcase = page.getByRole("region", { name: "Social store examples" });
  await showcase.getByRole("button", { name: /Fashion & accessories/ }).click();
  await showcase.getByRole("button", { name: "TikTok", exact: true }).click();
  await expect(showcase.locator(".social-profile")).toHaveAttribute("data-platform", "tiktok");
  await expect(showcase.getByRole("heading", { name: "Everyday cotton tee" })).toBeVisible();
  await expect(showcase.getByRole("link", { name: "Try the sample basket" })).toHaveAttribute("href", "/demo?store=fashion&platform=tiktok");
  await showcase.getByRole("link", { name: "Try this store template" }).click();
  await expect(page).toHaveURL(/store=fashion&platform=tiktok/);
  await expect(page.locator(".social-profile")).toContainText("Thread & Form");
  for (const platform of ["Instagram", "TikTok", "Facebook", "WhatsApp", "Pinterest", "YouTube"]) {
    await page.getByRole("group", { name: "Social storefront style" }).getByRole("button", { name: platform, exact: true }).click();
    await expect(page.locator(".social-profile")).toHaveAttribute("data-platform", platform.toLowerCase());
  }
  for (const category of ["Food & drinks", "Fashion & accessories", "Beauty & wellness", "Crafts & handmade", "Digital products", "Services & experiences"]) {
    await page.getByRole("group", { name: "Business store category" }).getByRole("button", { name: new RegExp(category) }).click();
    await expect(page.locator(".food-menu-item")).toHaveCount(category === "Digital products" ? 6 : 3);
  }
});

test("catalog orders, platform changes, and category-specific resets preserve separate stores", async ({ page }) => {
  const mutations: string[] = [];
  page.on("request", request => { if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method())) mutations.push(request.url()); });
  await page.goto("/demo");
  await page.getByLabel("Quantity for The everyday sourdough").fill("2");
  await page.getByRole("button", { name: "Your brand", exact: true }).click();
  await page.getByLabel("Sample business name").fill("My sample bakery");
  await page.getByRole("button", { name: "Update demo brand" }).click();
  await page.getByRole("button", { name: "Storefront", exact: true }).click();
  await page.getByRole("button", { name: /Fashion & accessories/ }).click();
  await page.getByLabel("Quantity for Everyday cotton tee").fill("1");
  await expect(page.locator(".food-basket-total")).toContainText("$36.00");
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await page.getByRole("button", { name: "Fulfillment", exact: true }).click();
  const order = page.locator(".food-packing-row").filter({ hasText: "DEMO-1004" });
  await expect(order).toContainText("Everyday cotton tee");
  await order.getByRole("button", { name: "Mark packed" }).click();
  await page.getByRole("button", { name: "Insights", exact: true }).click();
  await expect(page.locator(".food-demo-stats")).toContainText("$336.00");
  await page.getByRole("button", { name: "Storefront", exact: true }).click();
  await page.getByRole("button", { name: "YouTube", exact: true }).click();
  await page.getByRole("button", { name: /^Orders/ }).click();
  await expect(page.locator(".food-order-list article")).toHaveCount(4);
  await page.getByRole("button", { name: "Storefront", exact: true }).click();
  await page.getByRole("button", { name: "Reset demo", exact: true }).click();
  await page.getByRole("button", { name: "Confirm reset demo", exact: true }).click();
  await page.getByRole("button", { name: /Food & drinks/ }).click();
  await expect(page.locator(".social-profile")).toContainText("My sample bakery");
  await expect(page.getByLabel("Quantity for The everyday sourdough")).toHaveValue("2");
  await page.reload();
  await expect(page.locator(".social-profile")).toContainText("Sunday & Slow");
  await expect(page.getByLabel("Quantity for The everyday sourdough")).toHaveValue("0");
  expect(mutations).toEqual([]);
});

test("sample social search saves ideas into an interactive growth plan", async ({ page }) => {
  await page.goto("/demo?tab=search");
  await page.getByLabel("Social search keyword").fill("#BAKERY");
  await page.getByLabel("Search social platform").selectOption("instagram");
  await page.getByLabel("Search business category").selectOption("food");
  await page.getByLabel("Sample content type").selectOption("post");
  await page.getByLabel(/Minimum sample interactions/).fill("80");
  await expect(page.locator(".social-search-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Save growth idea" }).click();
  await page.getByRole("button", { name: "Growth plan", exact: true }).click();
  await expect(page.locator(".social-saved-plan")).toContainText("Sunday & Slow process story");
  await page.getByLabel("Growth planning goal").selectOption("retention");
  await expect(page.locator(".social-calendar article").first()).toContainText("Invite permission-based follow-up");
  await page.getByLabel("Growth experiment title").fill("Local lunch story");
  await page.getByLabel("Growth experiment notes").fill("Explain the ordering window clearly.");
  await page.getByRole("button", { name: "Add growth experiment" }).click();
  const idea = page.locator(".social-saved-plan article").filter({ hasText: "Local lunch story" });
  await idea.getByRole("button", { name: "Mark tested" }).click();
  await expect(idea.getByRole("button", { name: "Reopen experiment" })).toBeVisible();
  await page.getByLabel("Growth experiment title").fill("LOCAL LUNCH STORY");
  await page.getByLabel("Growth experiment notes").fill("Another plan");
  await page.getByRole("button", { name: "Add growth experiment" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "already in your growth plan" })).toBeVisible();
  await idea.getByRole("button", { name: /Remove growth idea/ }).click();
  await expect(idea).toHaveCount(0);
  await page.getByRole("button", { name: "Social search", exact: true }).click();
  await page.getByLabel("Social search keyword").fill("no sample matches this");
  await expect(page.getByText(/No fictional results match/)).toBeVisible();
  await page.getByRole("button", { name: "Clear social filters" }).click();
  await expect(page.locator(".social-search-card")).toHaveCount(18);
});

test("retention respects fictional consent and connects return purchases to insights", async ({ page }) => {
  await page.goto("/demo?tab=retention");
  const alex = page.locator(".social-customer-list article").filter({ hasText: "Alex (fictional)" });
  const sam = page.locator(".social-customer-list article").filter({ hasText: "Sam (fictional)" });
  await expect(sam.getByRole("button", { name: "Plan retention action" })).toBeDisabled();
  await alex.getByRole("button", { name: "Plan retention action" }).click();
  await page.getByRole("button", { name: "Mark reviewed" }).click();
  await expect(page.locator(".social-retention-plan")).toContainText("Reviewed locally");
  await alex.getByRole("button", { name: "Simulate return purchase" }).click();
  await expect(alex).toContainText("2 purchases");
  await expect(alex).toContainText("Repeat buyers");
  await page.getByRole("button", { name: "Insights", exact: true }).click();
  await expect(page.locator(".food-demo-stats")).toContainText("$98.00");
  await page.getByRole("button", { name: "Drops", exact: true }).click();
  await page.getByLabel("Simulated ordering status").selectOption("closed");
  await page.getByRole("button", { name: "Retention", exact: true }).click();
  await alex.getByRole("button", { name: "Simulate return purchase" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Open the simulated drop before placing a sample order." })).toBeVisible();
});

test("food channels distinguish discovery from ordering and support local planning", async ({ page }) => {
  await page.goto("/demo?tab=channels");
  await expect(page.locator(".social-channel-card")).toHaveCount(23);
  await page.getByLabel("Food channel category").selectOption("delivery");
  await expect(page.locator(".social-channel-card")).toHaveCount(6);
  await page.getByLabel("Search food channels").fill("Uber");
  await expect(page.locator(".social-channel-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Add channel to growth plan" }).click();
  await page.getByRole("button", { name: "Growth plan", exact: true }).click();
  await expect(page.locator(".social-saved-plan")).toContainText("Review Uber Eats for food sales");
  await page.getByRole("button", { name: "Food channels", exact: true }).click();
  await page.getByLabel("Search food channels").fill("no such food channel");
  await expect(page.getByText(/No channels match/)).toBeVisible();
  await page.getByRole("button", { name: "Clear channel filters" }).click();
  await page.locator(".social-channel-card").filter({ has: page.getByRole("heading", { name: "TikTok", exact: true }) }).getByRole("button", { name: "Try food style" }).click();
  await expect(page.locator(".social-profile")).toHaveAttribute("data-platform", "tiktok");
});

test("invalid deep links warn explicitly; digital fulfillment remains a simulation", async ({ page }) => {
  await page.goto("/demo?store=fashion&store=food&platform=unknown&tab=unknown");
  await expect(page.getByRole("alert").filter({ hasText: /unavailable/ })).toBeVisible();
  await expect(page.locator(".social-profile")).toContainText("Sunday & Slow");
  await page.goto("/demo?store=digital&platform=youtube");
  await expect(page.locator(".food-menu-item")).toHaveCount(6);
  await page.getByLabel("Quantity for Social menu graphics kit").fill("1");
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await page.getByRole("button", { name: "Fulfillment", exact: true }).click();
  const order = page.locator(".food-packing-row").filter({ hasText: "DEMO-1004" });
  await order.getByRole("button", { name: "Mark ready" }).click();
  await order.getByRole("button", { name: "Mark completed" }).click();
  await page.getByRole("button", { name: "Insights", exact: true }).click();
  await expect(page.locator(".food-demo-stats")).toContainText("$265.00");
});

test("mobile navigation reaches all twelve tools without horizontal overflow or browser errors", async ({ page }) => {
  const errors: string[] = [], mutations: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => { if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method())) mutations.push(request.url()); });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/demo");
  const nav = page.getByRole("navigation", { name: "Food demo sections" });
  await expect(nav.getByRole("button")).toHaveCount(12);
  for (const section of ["Storefront", "Your brand", "Drops", "Orders", "Kitchen", "Insights", "Marketing", "Loyalty", "Growth plan", "Social search", "Retention", "Food channels"]) {
    await nav.getByRole("button", { name: new RegExp(`^${section}`) }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(errors).toEqual([]); expect(mutations).toEqual([]);
});

test("category switching preserves growth and retention plans and resets only the selected store", async ({ page }) => {
  await page.goto("/demo?tab=growth");
  await page.getByLabel("Growth planning goal").selectOption("retention");
  await page.locator(".social-calendar article").first().getByRole("button", { name: "Add to plan" }).click();
  await page.getByRole("button", { name: "Retention", exact: true }).click();
  await page.locator(".social-customer-list article").filter({ hasText: "Alex (fictional)" }).getByRole("button", { name: "Plan retention action" }).click();
  await page.getByRole("button", { name: "Mark reviewed" }).click();
  await page.getByRole("button", { name: "Storefront", exact: true }).click();
  await page.getByRole("button", { name: /Fashion & accessories/ }).click();
  await page.getByRole("button", { name: "Growth plan", exact: true }).click();
  await expect(page.locator(".social-saved-plan article")).toHaveCount(0);
  await page.locator(".social-calendar article").first().getByRole("button", { name: "Add to plan" }).click();
  await page.getByRole("button", { name: "Retention", exact: true }).click();
  await expect(page.locator(".social-retention-plan")).toHaveCount(0);
  await page.getByRole("button", { name: "Storefront", exact: true }).click();
  await page.getByRole("button", { name: /Food & drinks/ }).click();
  await page.getByRole("button", { name: "Growth plan", exact: true }).click();
  await expect(page.getByLabel("Growth planning goal")).toHaveValue("retention");
  await expect(page.locator(".social-saved-plan")).toContainText("Invite permission-based follow-up");
  await page.getByRole("button", { name: "Retention", exact: true }).click();
  await expect(page.locator(".social-retention-plan")).toContainText("Reviewed locally");
  await page.getByRole("button", { name: "Reset demo", exact: true }).click();
  await page.getByRole("button", { name: "Confirm reset demo", exact: true }).click();
  await expect(page.locator(".social-retention-plan")).toHaveCount(0);
  await page.getByRole("button", { name: "Storefront", exact: true }).click();
  await page.getByRole("button", { name: /Fashion & accessories/ }).click();
  await page.getByRole("button", { name: "Growth plan", exact: true }).click();
  await expect(page.locator(".social-saved-plan")).toContainText("Teach before you sell");
});
