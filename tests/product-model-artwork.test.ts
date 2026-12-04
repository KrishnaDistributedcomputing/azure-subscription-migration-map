import { Fragment, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ProductModelArtwork } from "../src/components/product-model-artwork";
import { productUseCases } from "../src/lib/product-use-cases";

describe("Gemini product-model illustrations", () => {
  it("renders rich accessible vector scenes for all 28 offers and ten models", () => {
    expect(new Set(productUseCases.map(item => item.goal)).size).toBe(10);
    for (const item of productUseCases) {
      const markup = renderToStaticMarkup(createElement(ProductModelArtwork, { item }));
      expect(markup).toContain('viewBox="0 0 640 360"');
      expect(markup).toContain(`data-art-model="${item.goal}"`);
      expect(markup).toContain('role="img"');
      expect(markup).toContain(item.platformName);
      expect(markup).toContain(item.title);
      expect((markup.match(/<(?:path|rect|circle|ellipse|polygon|line|polyline)\b/g) ?? []).length).toBeGreaterThanOrEqual(12);
      expect(markup).toMatch(/<(?:linearGradient|radialGradient)\b/);
      expect(markup).toContain("<filter");
      expect(markup).not.toMatch(/<(?:script|image|animate|foreignObject)\b/);
    }
  });
  it("keeps every visual-effect reference local and IDs unique across repeated offers", () => {
    const items = [...productUseCases, ...productUseCases];
    const markup = renderToStaticMarkup(createElement(Fragment, null, ...items.map((item, index) => createElement(ProductModelArtwork, { key: index, item }))));
    const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    expect(ids.length).toBeGreaterThan(items.length);
    expect(new Set(ids).size).toBe(ids.length);
    for (const svg of markup.matchAll(/<svg\b[\s\S]*?<\/svg>/g)) {
      const localIds = new Set([...svg[0].matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
      const references = [...svg[0].matchAll(/url\(#([^)]+)\)/g)].map(match => match[1]);
      expect(references.length).toBeGreaterThan(0);
      for (const reference of references) expect(localIds.has(reference)).toBe(true);
    }
  });
});
