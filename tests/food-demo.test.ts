import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { advanceDemoOrder, batchProjection, cartTotal, demoPickups, demoProducts, demoSummary, initialFoodDemo, pickupCapacity, placeDemoOrder, unitsOrdered } from "../src/lib/food-demo";
import { foodPhotos } from "../src/lib/food-photos";

const invalidCarts: Record<string, number>[] = [{}, { loaf: 0 }, { loaf: -1 }, { loaf: 1.5 }, { loaf: NaN }, { loaf: Infinity }, { unknown: 1 }];

describe("isolated food commerce simulation", () => {
  it("calculates exact sample totals without payment claims", () => {
    expect(demoSummary(initialFoodDemo)).toEqual({ orders: 3, sales: 8600, items: 10, ready: 1 });
    expect(cartTotal({ loaf: 1, bun: 1 })).toBe(1800);
    expect(cartTotal({ loaf: 1, bun: 1 }, true)).toBe(1620);
  });
  it("creates an immutable fictional order and updates stock and insight totals", () => {
    const next = placeDemoOrder(initialFoodDemo, { loaf: 2, cookie: 1, bun: 0 }, demoPickups[0], true);
    expect(next.orders[0]).toEqual({
      id: "DEMO-1004", customer: "You (demo guest)", pickup: demoPickups[0],
      items: { loaf: 2, cookie: 1 }, total: 3420, status: "confirmed"
    });
    expect(unitsOrdered(next, "loaf")).toBe(5);
    expect(demoSummary(next).sales).toBe(12020);
    expect(initialFoodDemo.orders).toHaveLength(3);
  });
  it.each(["closed", "scheduled"] as const)("does not accept orders when %s", drop => {
    expect(() => placeDemoOrder({ ...initialFoodDemo, drop }, { loaf: 1 }, demoPickups[0])).toThrow(/Open the simulated drop/);
  });
  it("allows exactly the remaining stock but never oversells", () => {
    const remaining = demoProducts[0].capacity - unitsOrdered(initialFoodDemo, "loaf");
    const soldOut = placeDemoOrder(initialFoodDemo, { loaf: remaining }, demoPickups[0]);
    expect(unitsOrdered(soldOut, "loaf")).toBe(demoProducts[0].capacity);
    expect(() => placeDemoOrder(soldOut, { loaf: 1 }, demoPickups[0])).toThrow(/Not enough sample stock/);
  });
  it("enforces exact pickup capacity without mixing windows", () => {
    const full = { ...initialFoodDemo, orders: Array.from({ length: pickupCapacity }, (_, i) => ({
      ...initialFoodDemo.orders[0], id: `FULL-${i}`, items: { bun: 1 }
    })) };
    expect(() => placeDemoOrder(full, { bun: 1 }, demoPickups[0])).toThrow(/window is full/);
    expect(placeDemoOrder(full, { bun: 1 }, demoPickups[1]).orders).toHaveLength(pickupCapacity + 1);
  });
  it.each(invalidCarts)("rejects invalid carts %j", cart => {
    expect(() => placeDemoOrder(initialFoodDemo, cart, demoPickups[0])).toThrow();
  });
  it("requires a known pickup window", () => {
    expect(() => placeDemoOrder(initialFoodDemo, { loaf: 1 }, "private address")).toThrow(/Choose a sample pickup/);
  });
  it("advances packing immutably without changing stock or financial totals", () => {
    const packed = advanceDemoOrder(initialFoodDemo, "DEMO-1001");
    const collected = advanceDemoOrder(packed, "DEMO-1001");
    expect(initialFoodDemo.orders[0].status).toBe("confirmed");
    expect(packed.orders[0].status).toBe("packed");
    expect(collected.orders[0].status).toBe("collected");
    expect(demoSummary(collected).sales).toBe(8600);
    expect(unitsOrdered(collected, "loaf")).toBe(3);
    expect(() => advanceDemoOrder(collected, "DEMO-1001")).toThrow(/already been collected/);
    expect(() => advanceDemoOrder(collected, "missing")).toThrow(/not in this demo/);
  });
});

describe("illustrative batch planning", () => {
  it("calculates exact whole-unit projections and integer-cent values", () => {
    expect(batchProjection("loaf", 24, 75)).toEqual({ sold: 18, remaining: 6, value: 21600 });
    expect(batchProjection("loaf", 33, 33)).toEqual({ sold: 10, remaining: 23, value: 12000 });
    expect(batchProjection("bun", 1, 0)).toEqual({ sold: 0, remaining: 1, value: 0 });
    expect(batchProjection("cookie", 100, 100)).toEqual({ sold: 100, remaining: 0, value: 140000 });
    expect(batchProjection("bun", 1, 99)).toEqual({ sold: 0, remaining: 1, value: 0 });
  });
  it.each([0, -1, 101, 1.5, NaN, Infinity])("rejects invalid batch size %s", batch => {
    expect(() => batchProjection("loaf", batch, 75)).toThrow(/batch size/);
  });
  it.each([-1, 101, .5, NaN, Infinity])("rejects invalid sell-through %s", percent => {
    expect(() => batchProjection("loaf", 24, percent)).toThrow(/sell-through/);
  });
  it("rejects unknown products instead of substituting a price", () => {
    expect(() => batchProjection("unknown", 24, 75)).toThrow(/Choose a sample product/);
  });
});

describe("openly licensed local photography", () => {
  it.each(demoProducts)("ships an optimized real image and attribution for $name", product => {
    const photo = foodPhotos[product.art];
    const file = readFileSync(join(process.cwd(), "public", ...photo.src.split("/").filter(Boolean)));
    expect(file.subarray(0, 4).toString()).toBe("RIFF");
    expect(file.subarray(8, 12).toString()).toBe("WEBP");
    expect(file.length).toBeGreaterThan(10000);
    expect(file.length).toBeLessThan(400000);
    expect(photo.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    expect(photo.licenseUrl).toMatch(/^https:\/\/creativecommons\.org\//);
    expect(photo.author).not.toBe("");
  });
});
