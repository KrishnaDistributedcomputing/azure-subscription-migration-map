import { describe, expect, it } from "vitest";
import { platformPlaybooks, playbookCategories } from "../src/lib/platform-playbooks";
import { findProductUseCase, filterProductUseCases, productUseCases, productUseCaseUrl, projectProductUseCase } from "../src/lib/product-use-cases";

describe("platform-correlated product use cases", () => {
  it("covers exactly all 28 platforms and ten models with original product concepts", () => {
    expect(productUseCases.map(item => item.id).sort()).toEqual(platformPlaybooks.map(item => item.id).sort());
    expect(new Set(productUseCases.map(item => item.title)).size).toBe(28);
    expect(new Set(productUseCases.map(item => item.goal)).size).toBe(10);
    for (const item of productUseCases) {
      expect(item.format.length).toBeGreaterThan(20);
      expect(item.steps).toHaveLength(3);
      expect(item.audience).toHaveLength(3);
      expect(item.visits).toBeLessThan(item.reach);
      const url = new URL(productUseCaseUrl(item), "https://example.com");
      expect(url.searchParams.get("case")).toBe(item.id);
      expect(url.searchParams.get("store")).toBe(item.store);
      expect(url.searchParams.get("tab")).toBe("growth");
      expect(url.hash).toBe("#use-cases");
    }
  });
  it("finds and filters examples without inventing platforms", () => {
    expect(findProductUseCase("unknown")).toBeUndefined();
    expect(findProductUseCase(["gumroad"])).toBeUndefined();
    expect(filterProductUseCases(" GUMROAD ").map(item => item.id)).toEqual(["gumroad"]);
    for (const goal of Object.keys(playbookCategories)) expect(productUseCases.some(item => item.goal === goal)).toBe(true);
    expect(filterProductUseCases("not an offer")).toHaveLength(0);
    expect(() => filterProductUseCases("x".repeat(121))).toThrow();
  });
  it("calculates exact cent-based revenue and contribution with whole projected outcomes", () => {
    const item = productUseCases[0];
    expect(projectProductUseCase(item, { visits: 100, conversion: 10, budget: 20 })).toEqual({ outcomes: 10, revenue: 19000, contribution: 15000 });
    expect(projectProductUseCase(item, { visits: 19, conversion: 5, budget: 0 })).toEqual({ outcomes: 0, revenue: 0, contribution: 0 });
    expect(projectProductUseCase(item, { visits: 0, conversion: 100, budget: 10 }).contribution).toBe(-1000);
    expect(projectProductUseCase(item, { visits: 100000, conversion: 100, budget: 5000 })).toEqual({ outcomes: 100000, revenue: 190000000, contribution: 169500000 });
    expect(projectProductUseCase(item, { visits: 1000, conversion: 0.1, budget: 0 }).outcomes).toBe(1);
  });
  it("does not fabricate royalties, commissions, or campaign payouts", () => {
    for (const id of ["skillshare", "partnerstack", "impact", "awin", "content-rewards"]) {
      const item = findProductUseCase(id);
      expect(item).toBeDefined();
      if (!item) throw new Error("Required example missing.");
      expect(projectProductUseCase(item, { visits: 100, conversion: 10, budget: 20 })).toEqual({ outcomes: 10, revenue: null, contribution: null });
    }
  });
  it("rejects invalid projection values rather than presenting false results", () => {
    for (const input of [{ visits: -1, conversion: 10, budget: 0 }, { visits: 100001, conversion: 10, budget: 0 }, { visits: 1.5, conversion: 10, budget: 0 }, { visits: 1, conversion: 101, budget: 0 }, { visits: 1, conversion: -0.1, budget: 0 }, { visits: 1, conversion: 10, budget: -1 }, { visits: 1, conversion: 10, budget: 0.5 }, { visits: 1, conversion: 10, budget: 5001 }, { visits: 1, conversion: NaN, budget: 0 }]) {
      expect(() => projectProductUseCase(productUseCases[0], input)).toThrow();
    }
    expect(() => projectProductUseCase(productUseCases[0], productUseCases[0])).toThrow();
  });
});
