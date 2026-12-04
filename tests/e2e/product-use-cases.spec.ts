import { test, expect } from "@playwright/test";
import { productUseCases } from "../../src/lib/product-use-cases";

test("hero previews a correlated product for every platform and preserves food controls", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/");
  const hero = page.locator(".hero-product-explorer");
  await expect(hero.getByRole("button", { name: "Bread", exact: true })).toBeVisible();
  for (const item of productUseCases) {
    await hero.getByLabel("Preview a product type").selectOption(item.goal);
    await hero.getByRole("combobox", { name: "Preview platform", exact: true }).selectOption(item.id);
    await expect(hero.getByRole("heading", { name: item.title, exact: true })).toBeVisible();
    const artwork = hero.locator("svg[data-art-model]");
    await expect(artwork).toHaveAttribute("data-art-model", item.goal);
    await expect(artwork).toHaveAttribute("aria-label", new RegExp(item.platformName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    const widthDifference = await artwork.evaluate(svg => {
      const card = svg.closest(".offer-concept");
      if (!card) throw new Error("Artwork must belong to a product concept.");
      return Math.abs(svg.getBoundingClientRect().width - card.clientWidth);
    });
    expect(widthDifference).toBeLessThan(1);
    await expect(hero.getByRole("link", { name: "Explore this sample use case" })).toHaveAttribute("href", /case=/);
    if (item.price === null) await expect(hero.getByText("Platform/program-dependent earnings")).toBeVisible();
  }
  await hero.getByLabel("Preview a product type").selectOption("food");
  await hero.getByRole("button", { name: "Cookies", exact: true }).click();
  await expect(hero.getByRole("img", { name: "Chocolate chunk cookies on a wooden cutting board" })).toBeVisible();
});

test("repeated artwork keeps unique SVG definitions and keyboard navigation", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await page.getByLabel("Preview a product type").selectOption("downloads");
  await expect(page.locator("svg[data-art-model=downloads]")).toHaveCount(2);
  const ids = await page.locator("svg[data-art-model] [id]").evaluateAll(nodes => nodes.map(node => node.id));
  expect(new Set(ids).size).toBe(ids.length);
  const card = page.locator(".use-case-card").first();
  await card.focus();
  await expect(card).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(card).toHaveAttribute("aria-pressed", "true");
  expect(errors).toEqual([]);
});

test("case studio calculates, resets, filters and opens the matching demo without real writes", async ({ page }) => {
  const mutations: string[] = [];
  page.on("request", request => { if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method()) && !request.url().includes("/__nextjs")) mutations.push(request.url()); });
  await page.goto("/");
  const studio = page.getByRole("region", { name: "Business use cases", exact: true });
  await expect(studio.locator(".use-case-card")).toHaveCount(28);
  await studio.getByLabel("Projected offer visits").fill("100");
  await studio.getByLabel("Projected outcome rate (%)").fill("10");
  await studio.getByLabel("Sample promotion budget (USD)").fill("20");
  await studio.getByRole("button", { name: "Calculate scenario" }).click();
  await expect(studio.locator(".use-case-projection")).toContainText("$190.00");
  await expect(studio.locator(".use-case-projection")).toContainText("$150.00");
  await studio.getByRole("button", { name: "Reset this scenario" }).click();
  await expect(studio.getByLabel("Projected offer visits")).toHaveValue("180");
  await studio.getByLabel("Search product use cases").fill("Skillshare");
  await expect(studio.locator(".use-case-card")).toHaveCount(1);
  await studio.locator(".use-case-card").click();
  await expect(studio.locator(".use-case-projection")).toContainText("Not estimated");
  await studio.getByRole("link", { name: "Open matching practice demo" }).click();
  await page.waitForURL(/case=skillshare/);
  await expect(page.getByRole("region", { name: "Business use cases", exact: true }).locator(".use-case-dashboard")).toContainText("Food photography fundamentals");
  expect(mutations).toEqual([]);
});

test("mobile product concepts and scenario controls fit without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByLabel("Preview a product type").selectOption("community");
  await page.getByRole("combobox", { name: "Preview platform", exact: true }).selectOption("whop");
  await expect(page.getByRole("heading", { name: "Food business operations club", exact: true })).toBeVisible();
  const studio = page.getByRole("region", { name: "Business use cases", exact: true });
  await studio.getByLabel("Use-case category").selectOption("content");
  await expect(studio.locator(".use-case-card")).toHaveCount(2);
  await studio.getByLabel("Search product use cases").fill("no match");
  await expect(studio.getByText(/No product use cases match/)).toBeVisible();
  await studio.getByRole("button", { name: "Clear use-case filters" }).click();
  await expect(studio.locator(".use-case-card")).toHaveCount(28);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto("/demo?tab=growth&store=digital&case=unknown");
  await expect(page.getByRole("alert").filter({ hasText: "product use case is unavailable" })).toBeVisible();
  await page.goto("/demo?tab=growth&store=digital&case=gumroad&case=payhip");
  await expect(page.getByRole("alert").filter({ hasText: "product use case is unavailable" })).toBeVisible();
  await page.goto("/demo?tab=growth&store=food&case=gumroad");
  await expect(page.getByRole("alert").filter({ hasText: "product use case is unavailable" })).toBeVisible();
});
