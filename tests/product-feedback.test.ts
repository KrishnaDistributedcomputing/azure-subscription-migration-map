import { describe, expect, it } from "vitest";
import { productFeedbackInput } from "../src/lib/product-feedback";

const input = { request_id: "40000000-0000-4000-8000-000000000001", interest: "yes", amount: 25, currency: "USD", billing_period: "monthly", comments: "Useful customer planning", consent: true, website: "" };
describe("product buying-interest feedback", () => {
  it("retains interest, numeric price, currency, period, and trimmed feedback", () => {
    expect(productFeedbackInput.parse({ ...input, comments: "  Useful customer planning  " })).toEqual(input);
  });
  it.each(["no", "free_only", "maybe"])("preserves an unpriced %s response without inventing an amount", interest => {
    expect(productFeedbackInput.parse({ ...input, interest, amount: null }).amount).toBeNull();
  });
  it.each([
    { amount: null }, { amount: 0 }, { amount: -1 }, { amount: Infinity }, { amount: NaN },
    { amount: "25" }, { amount: 1000000000 }, { currency: "BAD" }, { amount: 1.001 },
    { interest: "no", amount: 5 }, { interest: "free_only", amount: 0 },
    { consent: false }, { website: "bot.example" }, { billing_period: "weekly" },
    { comments: "x".repeat(2001) }, { request_id: "invalid" }, { extra: "unexpected" }
  ])("rejects invalid input %j", invalid => {
    expect(productFeedbackInput.safeParse({ ...input, ...invalid }).success).toBe(false);
  });
  it.each([["JPY", 25], ["KWD", 1.005], ["USD", 1.25], ["BHD", 1.005]])("supports exact %s price precision", (currency, amount) => {
    expect(productFeedbackInput.safeParse({ ...input, currency, amount }).success).toBe(true);
  });
});
