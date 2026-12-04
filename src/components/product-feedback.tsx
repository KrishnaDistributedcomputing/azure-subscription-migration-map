"use client";

import { useRef, useState } from "react";
import { Check, MessageSquarePlus, Send } from "lucide-react";
import { api } from "@/lib/client-api";
import { currencyOptions, currencyStep } from "@/lib/regions";
import { buyingInterest, paymentPeriods, productFeedbackInput, productFeedbackSaved, type ProductFeedbackInput } from "@/lib/product-feedback";
import { Modal } from "./modal";

export function ProductFeedback() {
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [period, setPeriod] = useState("monthly");
  const [comments, setComments] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const submission = useRef<{ signature: string; id: string } | null>(null);
  const priced = interest === "yes" || interest === "maybe";
  return <><button className="food-button food-coral food-feedback-launcher" aria-haspopup="dialog" onClick={() => setOpen(true)} disabled={busy}><MessageSquarePlus size={18} />{busy ? "Saving feedback..." : "Give feedback"}</button>
    {open && <Modal title={saved ? "Thank you for helping shape SocialDesk." : "Would SocialDesk work for you?"} eyebrow="YOUR FEEDBACK. OUR NEXT CHAPTER." onClose={() => setOpen(false)}>
      <div className="product-feedback-form">
        {saved ? <div role="status" className="product-feedback-success"><span><Check size={26} /></span><h3>Your feedback is saved.</h3><p>Your response helps us understand buying interest and pricing. This is not an order, payment, or commitment to buy.</p><button className="food-button food-dark" onClick={() => setOpen(false)}>Done</button></div> : <>
          <p>Share feedback about <strong>SocialDesk itself</strong>, not the sample store products. No sign-in, name, email, or phone number is required.</p>
          <form onSubmit={async event => {
            event.preventDefault(); setError("");
            try {
              const fields = { interest, amount: priced && amount.trim() ? Number(amount) : null, currency, billing_period: period, comments, consent, website };
              const signature = JSON.stringify(fields);
              if (!submission.current || submission.current.signature !== signature) submission.current = { signature, id: crypto.randomUUID() };
              const result = productFeedbackInput.safeParse({ ...fields, request_id: submission.current.id });
              if (!result.success) throw new Error(result.error.issues[0].message);
              const input: ProductFeedbackInput = result.data;
              setBusy(true);
              productFeedbackSaved.parse(await api("/api/feedback", "POST", input));
              setSaved(true); setComments(""); setAmount("");
            } catch (error) {
              setError(error instanceof Error ? error.message : "Feedback could not be saved. Please retry."); setOpen(true);
            } finally { setBusy(false); }
          }}>
            <fieldset disabled={busy}><label>Would you buy SocialDesk?<select value={interest} required onChange={event => { setInterest(event.target.value); setAmount(""); }}>{<option value="">Choose your buying interest</option>}{Object.entries(buyingInterest).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
              <div className="product-feedback-price-grid"><label>Currency<select value={currency} onChange={event => setCurrency(event.target.value)}>{currencyOptions.map(value => <option key={value} value={value}>{value}</option>)}</select></label><label>Price basis<select value={period} onChange={event => setPeriod(event.target.value)}>{Object.entries(paymentPeriods).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label></div>
              {priced && <label>Maximum price you would be comfortable paying<input type="number" inputMode="decimal" min={currencyStep(currency)} max={999999999} step={currencyStep(currency)} value={amount} required={interest === "yes"} onChange={event => setAmount(event.target.value)} placeholder={interest === "maybe" ? "Optional if you are not sure" : "Enter an amount"} /><small>{currency} · {Object.hasOwn(paymentPeriods, period) ? paymentPeriods[period as keyof typeof paymentPeriods] : ""}. An opinion, not an advertised price.</small></label>}
              <label>Your feedback or suggestions<textarea value={comments} onChange={event => setComments(event.target.value)} rows={3} maxLength={2000} placeholder="What would make SocialDesk useful enough for you to buy?" /><small>{comments.length}/2,000 characters. Please do not include sensitive personal information.</small></label>
              <label className="product-feedback-honeypot" aria-hidden="true">Website<input value={website} onChange={event => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" /></label>
              <label className="product-feedback-consent"><input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} required />I agree to save this response for SocialDesk product and pricing research.</label>
              <p className="product-feedback-privacy">Responses are private to the product team. We use a hashed network identifier only for short-lived abuse limits; your IP address is not stored with feedback. No marketing signup or payment is created.</p>
              <button className="food-button food-coral" type="submit" disabled={busy}><Send size={16} />{busy ? "Saving feedback..." : "Save feedback"}</button>
            </fieldset>
          </form>
          {error && <div className="food-feedback food-error" role="alert">{error}</div>}
        </>}
      </div>
    </Modal>}
  </>;
}
