import { describe, expect, it } from "vitest";
import {
  countryCurrencies, countryDefaults, countryOptions, currencyOptions, currencyStep, dateKey, formatDate,
  formatMoney, preferencesSchema, selectableCountryOptions
} from "../src/lib/regions";
import { leadInput, metrics, toCsv } from "../src/lib/models";
import { previewLeads } from "../src/lib/preview";

const india = { country_code: "IN", currency: "INR", locale: "en-IN", timezone: "Asia/Kolkata" };
describe("global regional preferences", () => {
  it("offers only the eight requested countries in alphabetical order", () => {
    expect(selectableCountryOptions.map(country => [country.code, country.name])).toEqual([
      ["AU", "Australia"], ["CA", "Canada"], ["ID", "Indonesia"], ["MY", "Malaysia"],
      ["SG", "Singapore"], ["LK", "Sri Lanka"], ["GB", "United Kingdom"], ["US", "United States"]
    ]);
  });
  it.each([
    ["SG", "SGD", "Asia/Singapore"], ["CA", "CAD", "America/Toronto"], ["GB", "GBP", "Europe/London"], ["MY", "MYR", "Asia/Kuala_Lumpur"],
    ["ID", "IDR", "Asia/Jakarta"], ["US", "USD", "America/New_York"], ["LK", "LKR", "Asia/Colombo"], ["AU", "AUD", "Australia/Sydney"]
  ])("maps %s to its currency %s and operating timezone %s", (country, currency, timezone) => {
    expect(selectableCountryOptions.some(option => option.code === country)).toBe(true);
    expect(countryDefaults(country).currency).toBe(currency);
    expect(countryDefaults(country).timezone).toBe(timezone);
    expect(preferencesSchema.safeParse(countryDefaults(country)).success).toBe(true);
  });
  it("lists countries and regions worldwide without choosing one on a user's behalf", () => {
    expect(countryOptions.length).toBe(252);
    for (const code of ["IN", "GB", "US", "JP", "BR", "ZA", "AE", "NZ"]) {
      expect(countryOptions.some(country => country.code === code)).toBe(true);
    }
    expect(countryDefaults("IN")).toEqual(india);
    expect(countryDefaults("GB")).toEqual({ country_code: "GB", currency: "GBP", locale: "en-GB", timezone: "Europe/London" });
    expect(() => countryDefaults("ZZ")).toThrow("Choose a country");
  });
  it.each([
    ["IN", "INR"], ["US", "USD"], ["GB", "GBP"], ["JP", "JPY"],
    ["AE", "AED"], ["CA", "CAD"], ["AU", "AUD"], ["DE", "EUR"]
  ])("maps %s to %s automatically", (country, currency) => {
    expect(countryDefaults(country).currency).toBe(currency);
    expect(countryCurrencies(country)).toContain(currency);
  });
  it("uses supported mappings for every listed country and leaves unmapped regions explicit", () => {
    for (const country of countryOptions) {
      const expected = country.currencies.filter(currency => currencyOptions.includes(currency));
      expect(countryCurrencies(country.code)).toEqual(expected);
      expect(countryDefaults(country.code).currency).toBe(expected[0] ?? "");
    }
    expect(countryCurrencies("AQ")).toEqual([]);
    expect(countryDefaults("AQ").currency).toBe("");
    expect(() => countryCurrencies("ZZ")).toThrow("Choose a country");
  });
  it("allows international currency overrides independently of country", () => {
    expect(preferencesSchema.safeParse({ ...india, currency: "USD" }).success).toBe(true);
    expect(countryCurrencies("BT")).toEqual(["BTN", "INR"]);
  });
  it.each([
    india,
    { country_code: "GB", currency: "GBP", locale: "en-GB", timezone: "Europe/London" },
    { country_code: "JP", currency: "JPY", locale: "ja-JP", timezone: "Asia/Tokyo" },
    { country_code: "NZ", currency: "NZD", locale: "en-NZ", timezone: "Pacific/Auckland" }
  ])("accepts explicit international preferences %j", preferences => {
    expect(preferencesSchema.safeParse(preferences).success).toBe(true);
  });
  it.each([
    { country_code: "" }, { country_code: "ZZ" }, { currency: "ZZZ" },
    { timezone: "Not/A_Timezone" }, { locale: "not_a_locale" }
  ])("rejects invalid regional input %j", patch => {
    expect(preferencesSchema.safeParse({ ...india, ...patch }).success).toBe(false);
  });
  it("formats money without converting or relabeling currency", () => {
    expect(formatMoney(125000, "INR", "en-IN")).toMatch(/INR.*1,25,000\.00/);
    expect(formatMoney(125000, "USD", "en-IN")).toMatch(/USD.*1,25,000\.00/);
    expect(formatMoney(100, "JPY", "ja-JP")).not.toContain(".00");
    expect(currencyStep("JPY")).toBe(1);
    expect(currencyStep("KWD")).toBe(.001);
  });
  it("uses the chosen timezone and keeps date-only follow-ups from shifting", () => {
    const date = new Date("2026-10-30T00:15:00Z");
    expect(dateKey(date, "Asia/Kolkata")).toBe("2026-10-30");
    expect(dateKey(date, "America/Los_Angeles")).toBe("2026-10-29");
    expect(formatDate("2026-10-30", { ...india, timezone: "America/Los_Angeles" })).toContain("30");
  });
  it("excludes other currencies from monetary aggregates without hiding contact counts", () => {
    const sample = previewLeads();
    const leads = [sample[0], { ...sample[1], currency: "INR", value: 10000 }];
    expect(metrics(leads, "USD")).toMatchObject({ total: 2, pipeline: 4800 });
    expect(metrics(leads, "INR")).toMatchObject({ total: 2, pipeline: 10000 });
    expect(toCsv(leads)).toContain('"INR"');
  });
  it("preserves legacy USD defaults and validates currency-specific precision", () => {
    const { currency: _currency, ...legacy } = previewLeads()[0];
    expect(_currency).toBe("USD");
    expect(leadInput.parse(legacy).currency).toBe("USD");
    expect(leadInput.safeParse({ ...legacy, currency: "JPY", value: 1.5 }).success).toBe(false);
    expect(leadInput.safeParse({ ...legacy, currency: "KWD", value: 1.234 }).success).toBe(true);
  });
});
