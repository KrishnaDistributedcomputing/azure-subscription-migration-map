"use client";

import { createContext, useContext, useState } from "react";
import { ArrowRight, Check, Globe2, Loader2, ShieldCheck } from "lucide-react";
import { SocialDeskLogo } from "./socialdesk-logo";
import Link from "next/link";
import {
  countryCurrencies, countryDefaults, countryMap, selectableCountryOptions, currencyOptions, formattingLocales,
  formatDate, formatMoney, preferencesSchema, timezoneOptions, type RegionalPreferences
} from "@/lib/regions";

export const RegionalContext = createContext<RegionalPreferences | null>(null);
export function useRegion() {
  const value = useContext(RegionalContext);
  if (!value) throw new Error("Workspace regional preferences have not been loaded.");
  return value;
}
export function Money({ value, currency }: { value: number; currency: string }) {
  return formatMoney(value, currency, useRegion().locale);
}
export function DateLabel({ value }: { value: string }) {
  return formatDate(value, useRegion());
}

export function CountrySelect({ value, onChange, disabled = false }: {
  value: string; onChange: (value: string) => void; disabled?: boolean;
}) {
  const selectable = !value || selectableCountryOptions.some(country => country.code === value);
  return <label>Country or region<select name="country_code" value={selectable ? value : ""} onChange={event => onChange(event.target.value)} required disabled={disabled} autoComplete="country">
    <option value="" disabled>Select your country or region</option>
    {selectableCountryOptions.map(country => <option key={country.code} value={country.code}>{country.name}</option>)}
  </select>{!selectable && <span className="region-hint" role="status">Your current country is no longer available for selection. Choose a listed country before saving.</span>}</label>;
}

export function RegionalForm({ initial, suggestedCountry, save, onboarding = false }: {
  initial: RegionalPreferences | null;
  suggestedCountry?: string;
  save: (preferences: RegionalPreferences) => Promise<void>;
  onboarding?: boolean;
}) {
  const [values, setValues] = useState(() => initial ??
    (suggestedCountry && selectableCountryOptions.some(country => country.code === suggestedCountry)
      ? countryDefaults(suggestedCountry)
      : { country_code: "", currency: "", locale: "", timezone: "" }));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const locales = values.country_code ? formattingLocales(values.country_code) : [];
  const mappedCurrencies = values.country_code ? countryCurrencies(values.country_code) : [];
  const countryName = countryMap.get(values.country_code)?.name;
  const suggestedTimezone = values.country_code ? countryDefaults(values.country_code).timezone : "";
  const timezones = [...new Set([...timezoneOptions, ...(values.timezone ? [values.timezone] : [])])].sort();
  const localeNames = new Intl.DisplayNames(["en"], { type: "language" });
  const currencyNames = new Intl.DisplayNames(["en"], { type: "currency" });
  const currencyOption = (currency: string) => <option key={currency} value={currency}>{currency} - {currencyNames.of(currency)}</option>;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setSaved(false);
    try {
      await save(preferencesSchema.parse(values));
      setSaved(true);
    } catch (e) { setError(e instanceof Error ? e.message : "Regional preferences could not be saved."); }
    finally { setBusy(false); }
  }
  return <form className="regional-form" onSubmit={submit}>
    <CountrySelect value={values.country_code} disabled={busy} onChange={code => {
      setValues(countryDefaults(code)); setSaved(false);
    }} />
    <div className="form-grid">
      <label>Default currency<select name="currency" value={values.currency} aria-describedby="country-currency-hint" required disabled={!values.country_code || busy} onChange={event => { setValues({ ...values, currency: event.target.value }); setSaved(false); }}>
        <option value="" disabled>Select currency</option>
        {mappedCurrencies.length > 0 && <optgroup label={`Currencies for ${countryName}`}>{mappedCurrencies.map(currencyOption)}</optgroup>}
        <optgroup label={mappedCurrencies.length ? "Other supported currencies" : "Supported currencies"}>{currencyOptions.filter(currency => !mappedCurrencies.includes(currency)).map(currencyOption)}</optgroup>
      </select></label>
      <label>Formatting locale<select name="locale" value={values.locale} required disabled={!values.country_code || busy} onChange={event => { setValues({ ...values, locale: event.target.value }); setSaved(false); }}>
        <option value="" disabled>Select formatting</option>{[...new Set([...locales, ...(values.locale ? [values.locale] : [])])].map(locale => <option key={locale} value={locale}>{localeNames.of(locale)} ({locale})</option>)}
      </select></label>
    </div>
    <p className="region-hint" id="country-currency-hint" aria-live="polite">{!countryName
      ? "Select a country to automatically choose its mapped currency. You can choose a different supported currency."
      : mappedCurrencies.length
        ? `Suggested for ${countryName}: ${mappedCurrencies[0]} - ${currencyNames.of(mappedCurrencies[0])}. You can choose a different supported currency.`
        : `No currency is mapped to ${countryName}. Choose a supported currency for your business.`}</p>
    <label>Operating timezone<select name="timezone" value={values.timezone} aria-describedby="country-timezone-hint" required disabled={!values.country_code || busy} onChange={event => { setValues({ ...values, timezone: event.target.value }); setSaved(false); }}>
      <option value="" disabled>Select your operating timezone</option>{timezones.map(timezone => <option key={timezone} value={timezone}>{timezone.replaceAll("_", " ")}</option>)}
    </select></label>
    <p className="region-hint" id="country-timezone-hint" aria-live="polite">{suggestedTimezone
      ? `Default for ${countryName}: ${suggestedTimezone.replaceAll("_", " ")}. Change it to match your operating location.`
      : "Choose your operating location, not a visitor's location."} Formatting locale changes dates and numbers; interface text is currently English.</p>
    <div className="regional-availability"><ShieldCheck size={18} /><div><strong>Global app access. Clear service boundaries.</strong><p>Country selection does not enable payments, food ordering, SMS, or WhatsApp. Those services are not implemented or configured yet. Social connections still require approved platform access.</p></div></div>
    {!onboarding && <p className="region-hint">Changing country or currency affects new leads only. Existing amounts retain their recorded currency. No exchange-rate conversion is performed.</p>}
    {error && <div className="notice error" role="alert">{error}</div>}
    {saved && <div className="notice" role="status">Regional preferences saved.</div>}
    <button className="button primary wide" disabled={busy}>{busy ? <Loader2 className="spin" size={16} /> : onboarding ? <ArrowRight size={16} /> : <Check size={16} />}{busy ? "Saving preferences..." : onboarding ? "Continue to workspace" : "Save regional preferences"}</button>
  </form>;
}

export function RegionalOnboarding({ preview, suggestedCountry, save, error, retry }: {
  preview: boolean; suggestedCountry?: string; save: (preferences: RegionalPreferences) => Promise<void>;
  error?: string; retry: () => void;
}) {
  return <main className="onboarding-page">
    <header className="onboarding-header"><Link href="/" className="brand"><SocialDeskLogo /></Link><span className="global-tag"><Globe2 size={15} />Built for a connected world</span></header>
    <div className="onboarding-layout"><section className="onboarding-story"><span className="eyebrow">YOUR BUSINESS. YOUR PART OF THE WORLD.</span><h1>Local roots.<br />Global possibilities<span>.</span></h1><p>Wherever you grow, make this workspace yours. Tell us where you operate and choose the preferences that fit your business.</p><div className="region-benefits"><span><Check size={15} />All listed countries and regions can use the app</span><span><Check size={15} />Your currency, dates, and operating timezone</span><span><Check size={15} />Change your preferences later in Settings</span></div><div className="onboarding-globe" aria-hidden="true"><Globe2 size={150} strokeWidth={.6} /><span className="globe-dot globe-dot-one" /><span className="globe-dot globe-dot-two" /></div></section>
    <section className="panel onboarding-card"><span className="settings-icon"><Globe2 size={22} /></span><span className="eyebrow">LET&apos;S START WITH YOUR LOCATION</span><h2>Where is your business based?</h2><p>{preview ? "You're exploring a preview. Preferences stay in this browser." : "Save your preferences securely to your account."}</p>{error && <div className="notice error" role="alert">{error}<button className="text-button" type="button" onClick={retry}>Retry loading</button></div>}<RegionalForm initial={null} suggestedCountry={suggestedCountry} save={save} onboarding /></section></div>
    <footer className="onboarding-footer">Global registration is not a promise of payment or messaging availability in every country.</footer>
  </main>;
}
