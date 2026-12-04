import { countries } from "countries-list";
import { z } from "zod";

export const countryOptions = Object.entries(countries).map(([code, country]) => ({
  code, name: country.name, currencies: country.currency, languages: country.languages
})).sort((a, b) => a.name.localeCompare(b.name, "en"));
export const countryMap = new Map(countryOptions.map(country => [country.code, country]));
const selectableCountryCodes = new Set(["SG", "CA", "GB", "MY", "ID", "US", "LK", "AU"]);
export const selectableCountryOptions = countryOptions.filter(country => selectableCountryCodes.has(country.code));
export const currencyOptions = Intl.supportedValuesOf("currency");
const currencySet = new Set(currencyOptions);
export const timezoneOptions = ["UTC", ...Intl.supportedValuesOf("timeZone")];
const countryTimezones = new Map([
  ["SG", "Asia/Singapore"], ["CA", "America/Toronto"], ["GB", "Europe/London"],
  ["MY", "Asia/Kuala_Lumpur"], ["ID", "Asia/Jakarta"], ["US", "America/New_York"],
  ["LK", "Asia/Colombo"], ["AU", "Australia/Sydney"], ["IN", "Asia/Kolkata"]
]);

export const countryCode = z.string().refine(value => countryMap.has(value), "Choose a country or region from the list.");
export const currencyCode = z.string().refine(value => currencySet.has(value), "Choose a supported currency.");
export const preferencesSchema = z.object({
  country_code: countryCode,
  currency: currencyCode,
  locale: z.string().min(2).max(35).refine(value => {
    try { return Intl.NumberFormat.supportedLocalesOf([value]).length === 1; }
    catch { return false; }
  }, "Choose a supported formatting locale."),
  timezone: z.string().min(1).max(80).refine(value => {
    try { new Intl.DateTimeFormat("en", { timeZone: value }); return true; }
    catch { return false; }
  }, "Choose a valid timezone.")
});
export type RegionalPreferences = z.infer<typeof preferencesSchema>;

export function countryCurrencies(code: string): string[] {
  const country = countryMap.get(code);
  if (!country) throw new Error("Choose a country or region from the list.");
  return country.currencies.filter(currency => currencySet.has(currency));
}

export function countryDefaults(code: string) {
  const currencies = countryCurrencies(code);
  return {
    country_code: code,
    currency: currencies[0] ?? "",
    locale: `en-${code}`,
    timezone: countryTimezones.get(code) ?? ""
  };
}

export function formattingLocales(code: string) {
  const country = countryMap.get(code);
  const locales = [`en-${code}`, ...(country?.languages.map(language => `${language}-${code}`) ?? [])];
  return [...new Set(locales)].filter(locale => preferencesSchema.shape.locale.safeParse(locale).success);
}

export function formatMoney(value: number, currency: string, locale: string) {
  currencyCode.parse(currency);
  return new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "code" }).format(value);
}

export function currencyStep(currency: string) {
  const digits = new Intl.NumberFormat("en", { style: "currency", currency }).resolvedOptions().maximumFractionDigits ?? 2;
  return 10 ** -digits;
}

export function dateKey(date: Date, timezone: string) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const get = (type: string) => parts.find(part => part.type === type)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function formatDate(date: string, preferences: RegionalPreferences) {
  const timestamp = date.includes("T");
  return new Intl.DateTimeFormat(preferences.locale, {
    month: "short", day: "numeric", timeZone: timestamp ? preferences.timezone : "UTC"
  }).format(new Date(timestamp ? date : date + "T12:00:00Z"));
}
