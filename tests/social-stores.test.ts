import { describe, expect, it } from "vitest";
import { cartTotal, demoPickups, demoProducts, demoSummary, initialFoodDemo, placeDemoOrder, unitsOrdered } from "../src/lib/food-demo";
import { foodChannelGroups, foodChannels, initialStoreDemo, resolveStoreSelection, socialPlatforms, storeCategories, storeDemoUrl, storeTemplates } from "../src/lib/social-stores";
import { addCustomGrowthIdea, changeGrowthIdea, growthCalendar, growthTactics, isGrowthGoal, isRetentionGoal, planGrowthIdea, planRetentionAction, repeatDemoPurchase, retentionCustomers, retentionSegment, reviewRetentionPlan, searchSocialLibrary, socialLibrary } from "../src/lib/social-growth";

describe("social store catalogs", () => {
  it("preserves the original food defaults", () => {
    expect(initialStoreDemo("food")).toBe(initialFoodDemo);
    expect(cartTotal({ loaf: 2 }, false)).toBe(2400);
    expect(demoSummary(initialFoodDemo)).toEqual({ orders: 3, sales: 8600, items: 10, ready: 1 });
    expect(storeDemoUrl("food", "instagram")).toBe("/demo");
    expect(storeTemplates.food.products.map(product => product.price)).toEqual(demoProducts.map(product => product.price));
  });
  for (const category of storeCategories) for (const platform of socialPlatforms) it(`${category}/${platform} resolves with a valid deep link and catalog`, () => {
    const selection = resolveStoreSelection(category, platform);
    expect(selection).toEqual({ category, platform, warning: "" });
    const url = new URL(storeDemoUrl(category, platform, "orders"), "https://example.test");
    expect(url.searchParams.get("store") ?? "food").toBe(category);
    expect(url.searchParams.get("platform") ?? "instagram").toBe(platform);
    expect(url.searchParams.get("tab")).toBe("orders");
    const products = storeTemplates[category].products;
    const state = initialStoreDemo(category);
    expect(new Set(products.map(product => product.id)).size).toBe(products.length);
    expect(state.orders).toHaveLength(3);
    expect(demoSummary(state, products).items).toBe(10);
    for (const order of state.orders) expect(order.total).toBe(cartTotal(order.items, false, products));
    const next = placeDemoOrder(state, { [products[0].id]: 1 }, demoPickups[0], true, products);
    expect(next.orders[0].total).toBe(Math.round(products[0].price * 0.9));
    expect(unitsOrdered(next, products[0].id)).toBe(4);
    expect(state.orders).toHaveLength(3);
  });
  it.each([null, "", [], ["food", "fashion"], "unknown", "toString"])("reports unsupported selections: %j", value => {
    expect(resolveStoreSelection(value, value).warning).not.toBe("");
  });
  it("rejects cross-catalog items and capacity overruns", () => {
    const state = initialStoreDemo("fashion"), products = storeTemplates.fashion.products;
    expect(() => placeDemoOrder(state, { loaf: 1 }, demoPickups[0], false, products)).toThrow();
    expect(() => placeDemoOrder(state, { tee: 16 }, demoPickups[0], false, products)).toThrow();
    expect(() => placeDemoOrder(state, { tee: 0.5 }, demoPickups[0], false, products)).toThrow();
  });
  it("includes food-oriented digital products and six types of food sales channels", () => {
    expect(storeTemplates.digital.products.map(product => product.id)).toEqual(expect.arrayContaining(["recipe-kit", "menu-kit", "meal-plan"]));
    expect(foodChannels).toHaveLength(23);
    expect(new Set(foodChannels.map(channel => channel.id)).size).toBe(23);
    expect(new Set(foodChannels.map(channel => channel.group)).size).toBe(Object.keys(foodChannelGroups).length);
    for (const channel of foodChannels) expect(new URL(channel.url).protocol).toBe("https:");
  });
});

describe("fictional social search and growth planning", () => {
  it("combines filters, case-insensitive keywords, and exact interaction thresholds", () => {
    expect(searchSocialLibrary("", "all", "all", "all")).toHaveLength(18);
    expect(new Set(socialLibrary.map(entry => entry.platform)).size).toBe(6);
    expect(searchSocialLibrary("  #BAKERY ", "instagram", "food", "post", 80).map(entry => entry.id)).toEqual(["food-post"]);
    expect(searchSocialLibrary("#bakery", "instagram", "food", "post", 81)).toHaveLength(0);
    expect(searchSocialLibrary("no such sample", "all", "all", "all")).toHaveLength(0);
    expect(() => searchSocialLibrary("", "all", "all", "all", -1)).toThrow();
    expect(() => searchSocialLibrary("", "all", "all", "all", 0.5)).toThrow();
    expect(() => searchSocialLibrary("x".repeat(121), "all", "all", "all")).toThrow();
  });
  it("saves tactics, sample results, and channels immutably", () => {
    const first = planGrowthIdea([], "teach"), second = planGrowthIdea(first, "food-post");
    const third = planGrowthIdea(second, "channel-shopify");
    expect(first).toHaveLength(1); expect(second).toHaveLength(2); expect(third).toHaveLength(3);
    expect(() => planGrowthIdea(third, "teach")).toThrow();
    expect(() => planGrowthIdea(third, "missing")).toThrow();
    expect(changeGrowthIdea(first, "teach")[0].done).toBe(true);
    expect(first[0].done).toBe(false);
    expect(changeGrowthIdea(first, "teach", true)).toEqual([]);
    expect(() => changeGrowthIdea(first, "missing")).toThrow();
  });
  it("validates custom ideas and allocates non-conflicting IDs", () => {
    const first = addCustomGrowthIdea([], "  New content  ", "  Plan a useful tip  ");
    expect(first[0]).toMatchObject({ id: "custom-1", title: "New content", notes: "Plan a useful tip" });
    expect(addCustomGrowthIdea(first, "Second idea", "Write a plan")[1].id).toBe("custom-2");
    expect(() => addCustomGrowthIdea(first, "new CONTENT", "Another plan")).toThrow();
    expect(() => addCustomGrowthIdea([], "", "Plan")).toThrow();
    expect(() => addCustomGrowthIdea([], "x".repeat(81), "Plan")).toThrow();
    expect(() => addCustomGrowthIdea([], "Plan", "x".repeat(241))).toThrow();
  });
  it("changes goal priorities while keeping all seven weekly prompts", () => {
    expect(growthCalendar("audience")[0].id).toBe("teach");
    expect(growthCalendar("sales")[0].id).toBe("offer");
    expect(growthCalendar("retention")[0].id).toBe("consent");
    expect(new Set(growthCalendar("retention").map(item => item.id)).size).toBe(growthTactics.length);
    expect(isGrowthGoal("toString")).toBe(false); expect(isRetentionGoal("toString")).toBe(false);
  });
});

describe("sample retention", () => {
  it.each([[1, 9999, 29, "new"], [2, 9999, 29, "repeat"], [1, 10000, 29, "vip"], [3, 12000, 30, "at-risk"]] as const)("segments %i purchases, %i cents, %i days as %s", (purchases, total, days, expected) => {
    expect(retentionSegment(purchases, total, days)).toBe(expected);
  });
  it("rejects invalid sample history and missing opt-in", () => {
    expect(() => retentionSegment(0, 0, 0)).toThrow();
    expect(() => retentionSegment(1, -1, 0)).toThrow();
    expect(() => retentionSegment(1, 100, 0.5)).toThrow();
    const customers = retentionCustomers(initialFoodDemo);
    expect(() => planRetentionAction([], customers, "Sam (fictional)", "reward")).toThrow(/not opted in/);
    expect(() => planRetentionAction([], customers, "Unknown", "reward")).toThrow();
    const plans = planRetentionAction([], customers, "Alex (fictional)", "thank-you");
    expect(() => planRetentionAction(plans, customers, "Alex (fictional)", "thank-you")).toThrow();
    expect(reviewRetentionPlan(plans, plans[0].id)[0].reviewed).toBe(true);
    expect(plans[0].reviewed).toBe(false);
    expect(() => reviewRetentionPlan(plans, "missing")).toThrow();
  });
  it("connects a return purchase to stock, sales, sample age, and repeat status", () => {
    const next = repeatDemoPurchase(initialFoodDemo, demoProducts, "Alex (fictional)", demoPickups[0]);
    expect(demoSummary(next)).toMatchObject({ sales: 9800, orders: 4, items: 11 });
    expect(retentionCustomers(next).find(customer => customer.name === "Alex (fictional)")).toMatchObject({ purchases: 2, ageDays: 0, segment: "repeat", total: 6000 });
    expect(initialFoodDemo.orders).toHaveLength(3);
    expect(() => repeatDemoPurchase({ ...initialFoodDemo, drop: "closed" }, demoProducts, "Alex (fictional)", demoPickups[0])).toThrow();
    expect(() => repeatDemoPurchase(initialFoodDemo, demoProducts, "Unknown", demoPickups[0])).toThrow();
    const full = { ...initialFoodDemo, orders: Array.from({ length: 8 }, (_, i) => ({ ...initialFoodDemo.orders[0], id: `FULL-${i}`, pickup: demoPickups[0] })) };
    expect(() => repeatDemoPurchase(full, demoProducts, "Alex (fictional)", demoPickups[0])).toThrow();
    const soldOut = { ...initialFoodDemo, orders: [{ ...initialFoodDemo.orders[0], items: { loaf: 18 } }] };
    expect(() => repeatDemoPurchase(soldOut, demoProducts, "Alex (fictional)", demoPickups[1])).toThrow();
  });
});
