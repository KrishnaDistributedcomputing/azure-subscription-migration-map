"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ZodError } from "zod";
import { ArrowUpRight, BookOpen, CheckCircle2, Download, GraduationCap, RotateCcw } from "lucide-react";
import { SocialDeskLogo } from "./socialdesk-logo";
import { ProductModelArtwork } from "./product-model-artwork";
import { TrainingPracticeCheck } from "./training-practice-check";
import { TrainingCourses } from "./training-courses";
import { productUseCases } from "@/lib/product-use-cases";
import { platformPlaybooks } from "@/lib/platform-playbooks";
import { demoMoney } from "@/lib/food-demo";
import {
  trainingLessons, trainingMinutes, trainingPlatforms, weekDays,
  stockAnalysis, stockWorksheetSchema, costAnalysis, costWorksheetSchema, costExamples,
  compareSuppliedPlans, decimalUnits, lessonComplete,
  type StockWorksheet, type CostWorksheet, type TrainingRecord
} from "@/lib/business-training";
import { createTrainingStore } from "@/lib/training-store";

const learningArtwork = productUseCases.find(item => item.id === "thinkific");
function TrainingArt() {
  if (!learningArtwork) throw new Error("The training illustration is missing.");
  return <ProductModelArtwork item={learningArtwork} />;
}
export function TrainingPreview() {
  return <section id="training" className="food-section training-teaser">
    <div><span className="food-kicker">MAKE THE NEXT MOVE A LITTLE SMARTER</span><h2>Learn it.<br /><em>Try it. Make it yours.</em></h2>
      <p>From a tea shop’s stockroom to your next digital offer. Learn to forecast demand, plan resources, compare platform costs, and deliver something worth coming back for.</p>
      <div className="training-teaser-stats"><span><strong>{trainingLessons.length}</strong> practical lessons</span><span><strong>{platformPlaybooks.length}</strong> platform references</span><span><strong>3</strong> practice tools</span></div>
      <Link className="food-button food-coral" href="/training">Start learning <ArrowUpRight size={18} /></Link><Link className="training-text-link training-modern-link" href="/training/modern-sales">Modern Sales Channels: 7 modules, 13 channels, ~6 hours <ArrowUpRight size={16} /></Link><p className="food-source-note">Foundations above; a separate full modern-sales course is also available. Free public self-study. Progress stays on this device. No sign-in or accreditation.</p>
    </div><div className="training-teaser-art"><TrainingArt /><span>Read a case. Try a worksheet. Explain your decision.</span></div>
  </section>;
}
const stockFields = ["opening", "deliveries", "sales", "waste", "adjustments", "counted", "unmet"] as const;
type StockField = typeof stockFields[number];
type StockDraft = { product: string; leadDays: string; safety: string; onOrder: string; reserved: string; rows: ({ [K in StockField]: string } & { note: string })[] };
function stockDraft(sheet: StockWorksheet): StockDraft {
  return { product: sheet.product, leadDays: String(sheet.leadDays), safety: String(sheet.safety), onOrder: String(sheet.onOrder), reserved: String(sheet.reserved),
    rows: sheet.rows.map(row => ({ opening: String(row.opening), deliveries: String(row.deliveries), sales: String(row.sales), waste: String(row.waste),
      adjustments: String(row.adjustments), counted: String(row.counted), unmet: String(row.unmet), note: row.note })) };
}
function integer(text: string, label: string, signed = false) {
  if (!(signed ? /^-?\d+$/ : /^\d+$/).test(text.trim())) throw new Error(`${label}: enter a whole number${signed ? "" : " at least zero"}.`);
  const value = Number(text);
  if (!Number.isSafeInteger(value)) throw new Error(`${label}: the number is too large.`);
  return value;
}
function inputError(error: unknown) {
  if (error instanceof ZodError) return error.issues.map(issue => `${issue.path.length ? `${issue.path.join(".")}: ` : ""}${issue.message}`).join(" ");
  return error instanceof Error ? error.message : "The worksheet could not be validated. Review the inputs.";
}
function StockLab({ value, save, blocked }: { value: StockWorksheet; save: (sheet: StockWorksheet) => boolean; blocked: boolean }) {
  const [draft, setDraft] = useState(() => stockDraft(value));
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const result = stockAnalysis(value);
  const serialized = JSON.stringify(value);
  const [loadedValue, setLoadedValue] = useState(serialized);
  if (loadedValue !== serialized) {
    setLoadedValue(serialized);
    if (!dirty) setDraft(stockDraft(value));
  }
  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const parsed = stockWorksheetSchema.parse({
        product: draft.product, leadDays: integer(draft.leadDays, "Lead days"), safety: integer(draft.safety, "Safety stock"),
        onOrder: integer(draft.onOrder, "Confirmed inbound"), reserved: integer(draft.reserved, "Reservations"),
        rows: draft.rows.map((row, index) => ({
          opening: integer(row.opening, `${weekDays[index]} opening`), deliveries: integer(row.deliveries, `${weekDays[index]} deliveries`),
          sales: integer(row.sales, `${weekDays[index]} sales`), waste: integer(row.waste, `${weekDays[index]} waste`),
          adjustments: integer(row.adjustments, `${weekDays[index]} adjustments`, true), counted: integer(row.counted, `${weekDays[index]} counted`),
          unmet: integer(row.unmet, `${weekDays[index]} unmet`), note: row.note
        }))
      });
      if (save(parsed)) { setDirty(false); setError(""); }
    } catch (error) { setError(inputError(error)); }
  }
  return <div className="training-lab-panel" id="stock-lab" role="tabpanel" aria-labelledby="stock-lab-tab">
    <h3>Follow one product for a week</h3><p>These are fictional practice records, including one count discrepancy and an opening-stock continuity issue. Record signed adjustments separately; do not hide waste or unmet demand.</p>
    <form onSubmit={submit}><fieldset disabled={blocked} className="training-form-fields"><legend className="training-sr">Seven-day stock worksheet</legend>
      <div className="training-input-grid">
        {(["product", "leadDays", "safety", "onOrder", "reserved"] as const).map(key => <label key={key}>{({ product: "Fictional product", leadDays: "Supplier lead time (days)", safety: "Chosen safety stock (units)", onOrder: "Confirmed inbound (units)", reserved: "Reserved (units)" })[key]}
          <input type={key === "product" ? "text" : "number"} required min={key === "product" ? undefined : 0} step={key === "product" ? undefined : 1} maxLength={key === "product" ? 60 : undefined} value={draft[key]}
            onChange={event => { setDraft({ ...draft, [key]: event.target.value }); setDirty(true); }} /></label>)}
      </div>
      <div className="training-table-wrap" tabIndex={0} aria-label="Scrollable seven-day stock worksheet"><table className="training-stock-table"><caption>Quantities are units. Expected closing = opening + deliveries + adjustments − sales − waste.</caption>
        <thead><tr><th scope="col">Day</th>{stockFields.map(key => <th scope="col" key={key}>{key === "unmet" ? "Unmet demand" : key}</th>)}<th scope="col">Note</th><th scope="col">Expected</th><th scope="col">Variance</th><th scope="col">Opening difference</th></tr></thead>
        <tbody>{draft.rows.map((row, index) => <tr key={weekDays[index]}><th scope="row">{weekDays[index]}</th>{stockFields.map(key => <td key={key}>
          <input aria-label={`${weekDays[index]} ${key}`} type="number" step="1" min={key === "adjustments" ? -100000 : 0} max="100000" required value={row[key]}
            onChange={event => { setDraft({ ...draft, rows: draft.rows.map((r, i) => i === index ? { ...r, [key]: event.target.value } : r) }); setDirty(true); }} /></td>)}
          <td><input aria-label={`${weekDays[index]} note`} value={row.note} maxLength={300} onChange={event => { setDraft({ ...draft, rows: draft.rows.map((r, i) => i === index ? { ...r, note: event.target.value } : r) }); setDirty(true); }} /></td>
          <td>{dirty ? "Pending" : result.rows[index].expected}</td><td className={!dirty && result.rows[index].variance !== 0 ? "training-warning" : ""}>{dirty ? "Pending" : result.rows[index].variance}</td>
          <td className={!dirty && result.rows[index].continuity !== 0 ? "training-warning" : ""}>{dirty ? "Pending" : result.rows[index].continuity}</td></tr>)}</tbody>
      </table></div>
      <button className="food-button food-coral" type="submit">Review and save stock worksheet</button>
    </fieldset></form>
    {error && <p role="alert" className="training-error">{error}</p>}
    {dirty ? <p role="status">Unsaved worksheet edits. Review and save to calculate the new stock analysis.</p> : <div className="training-results" role="region" aria-label="Stock analysis">
      <div><span>Observed weekly demand</span><strong>{result.demand} units</strong><small>Sales + recorded unmet demand</small></div>
      <div><span>Review threshold</span><strong>{result.threshold} units</strong><small>Mean daily demand × lead time + safety stock</small></div>
      <div><span>Inventory position</span><strong>{result.position} units</strong><small>Latest count + inbound − reservations</small></div>
      <p className="training-lab-note">{result.review ? "Review replenishment: inventory position is at or below the threshold." : "Inventory position is above the chosen review threshold."} This is not an automatic order quantity. Investigate nonzero variances and opening differences; confirm shelf life, cash, and supplier constraints.</p>
    </div>}
  </div>;
}
const costFields: { key: keyof CostWorksheet; label: string; kind: "money" | "rate" | "count" }[] = [
  { key: "price", label: "Sale price (USD)", kind: "money" }, { key: "orders", label: "Original orders in this month", kind: "count" },
  { key: "platformRate", label: "Platform fee (%)", kind: "rate" }, { key: "platformFixed", label: "Platform fixed fee per order (USD)", kind: "money" },
  { key: "processingRate", label: "Processing fee (%)", kind: "rate" }, { key: "processingFixed", label: "Processing fixed fee per order (USD)", kind: "money" },
  { key: "acquisitionRate", label: "Acquisition commission (%)", kind: "rate" }, { key: "acquiredOrders", label: "Orders subject to acquisition commission", kind: "count" },
  { key: "subscription", label: "Monthly subscription allocation (USD)", kind: "money" }, { key: "refunds", label: "Full-price refunded orders", kind: "count" },
  { key: "unitCost", label: "Delivery cost per original order (USD)", kind: "money" }, { key: "promotion", label: "Monthly promotion spend (USD)", kind: "money" },
  { key: "overhead", label: "Included monthly operating costs (USD)", kind: "money" }, { key: "otherFees", label: "Other monthly payout / FX / optional fees (USD)", kind: "money" }
];
function costDraft(value: CostWorksheet) {
  return costFields.reduce<Record<string, string>>((draft, field) => {
    draft[field.key] = field.kind === "count" ? String(value[field.key]) : (value[field.key] / 100).toFixed(2);
    return draft;
  }, {});
}
function CostLab({ value, save, blocked }: { value: CostWorksheet; save: (input: CostWorksheet) => boolean; blocked: boolean }) {
  const [draft, setDraft] = useState(() => costDraft(value));
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const result = costAnalysis(value);
  const serialized = JSON.stringify(value);
  const [loadedValue, setLoadedValue] = useState(serialized);
  if (loadedValue !== serialized) {
    setLoadedValue(serialized);
    if (!dirty) setDraft(costDraft(value));
  }
  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const input = costWorksheetSchema.parse(Object.fromEntries(costFields.map(field => {
        const raw = draft[field.key];
        if (typeof raw !== "string") throw new Error(`Missing ${field.label}.`);
        return [field.key, field.kind === "count" ? integer(raw, field.label) : decimalUnits(raw)];
      })));
      if (save(input)) { setDirty(false); setError(""); }
    } catch (error) { setError(inputError(error)); }
  }
  return <div className="training-lab-panel" id="cost-lab" role="tabpanel" aria-labelledby="cost-lab-tab">
    <h3>See what remains after the included costs</h3><p>USD practice for directly priced orders or subscriptions only—not a royalty, affiliate, or view-reward predictor. The examples reproduce assumptions in the supplied notes dated 31 October 2026; they are not independently reverified current platform quotes.</p>
    <form onSubmit={submit}><fieldset disabled={blocked} className="training-form-fields"><legend className="training-sr">Monthly fee and contribution worksheet</legend>
      <label className="training-example-select">Load an example<select defaultValue="" onChange={event => {
        const example = costExamples[event.target.value];
        if (!example) { setError("Unknown cost example. Choose one of the listed examples."); return; }
        setDraft(costDraft(example.input)); setDirty(true); setError("");
      }}><option value="" disabled>Choose practice assumptions</option>{Object.entries(costExamples).map(([id, example]) => <option value={id} key={id}>{example.label}</option>)}</select></label>
      <div className="training-input-grid">{costFields.map(field => <label key={field.key}>{field.label}<input type="number" required min={field.key === "price" ? 0.01 : 0}
        max={field.kind === "rate" ? 100 : field.kind === "count" ? 10000 : 100000} step={field.kind === "count" ? 1 : 0.01} value={draft[field.key]}
        onChange={event => { setDraft({ ...draft, [field.key]: event.target.value }); setDirty(true); }} /></label>)}</div>
      <button className="food-button food-coral" type="submit">Calculate and save cost worksheet</button>
    </fieldset></form>
    {error && <p role="alert" className="training-error">{error}</p>}
    {dirty ? <p role="status">Inputs changed. Calculate and save to see the new results.</p> : <>
      <dl className="training-cost-breakdown">{([
        ["Gross sales", result.gross], ["Platform fees", result.platform], ["Processing", result.processing], ["Acquisition", result.acquisition],
        ["Full-price refunds", result.refundAmount], ["Subscription allocation", value.subscription], ["Other selected fees", value.otherFees],
        ["Delivery costs", result.delivery], ["Promotion", value.promotion], ["Included operating costs", value.overhead]
      ] as const).map(([label, amount]) => <div key={label}><dt>{label}</dt><dd>{demoMoney(amount)}</dd></div>)}</dl>
      <div className="training-results" role="region" aria-label="Cost analysis"><div><span>After selected fees and refunds</span><strong>{demoMoney(result.remaining)}</strong></div>
        <div className={result.contribution < 0 ? "training-warning" : ""}><span>Contribution after included costs</span><strong data-testid="training-contribution">{demoMoney(result.contribution)}</strong><small>Not net profit or an earnings prediction</small></div></div>
    </>}
    <p className="training-lab-note">Assumptions: full-price refunds; selected fees and delivery costs remain charged on original orders. Percentage fees are rounded per order to cents, then multiplied. Acquisition applies only to the selected acquired orders. Annual commitments need separate cash-flow planning. Tax, partial refunds, tiered fees, variable prices, and omitted labour/costs are not modelled.</p>
    <p className="training-source-links">Verify before launch: <a href="https://gumroad.com/help/article/66-gumroads-fees" target="_blank" rel="noreferrer">Gumroad fee guide</a> · <a href="https://www.skool.com/pricing" target="_blank" rel="noreferrer">Skool pricing</a> · <a href="https://help.skool.com/article/226-traffic-sources" target="_blank" rel="noreferrer">Acquisition terms</a></p>
  </div>;
}
function PlanLab() {
  const [draft, setDraft] = useState("1000.00");
  const [sales, setSales] = useState(100000);
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const plans = compareSuppliedPlans(sales);
  const lowest = Math.min(...plans.map(plan => plan.cost));
  return <div className="training-lab-panel" id="plan-lab" role="tabpanel" aria-labelledby="plan-lab-tab"><h3>Compare a subscription with a platform percentage</h3>
    <p>Dated Payhip example from the supplied 31 October 2026 notes: Free at 5%; Plus at $29/month + 2%; Pro at $99/month + 0%. Not a live quote. This comparison is session-only; it is not part of the saved stock or cost worksheets.</p>
    <form onSubmit={event => {
      event.preventDefault();
      try { const amount = decimalUnits(draft); compareSuppliedPlans(amount); setSales(amount); setDirty(false); setError(""); }
      catch (error) { setError(inputError(error)); }
    }}><label>Monthly sales subject to platform fees (USD)<input type="number" min="0" max="100000" step="0.01" required value={draft} onChange={event => { setDraft(event.target.value); setDirty(true); }} /></label><button className="food-button food-coral">Compare supplied plan assumptions</button></form>
    {error && <p role="alert" className="training-error">{error}</p>}
    {dirty ? <p role="status">Compare to calculate the edited amount.</p> : <div className="training-results" role="region" aria-label="Plan cost comparison">{plans.map(plan => <div key={plan.name} className={plan.cost === lowest ? "training-best" : ""}>
      <span>{plan.name}</span><strong>{demoMoney(plan.cost)}</strong><small>{plan.cost === lowest ? "Lowest or tied platform cost under these assumptions" : "Monthly platform cost only"}</small></div>)}</div>}
    <p className="training-lab-note">Unrounded crossover points: $966.666… (Free/Plus) and $3,500 (Plus/Pro). Cent rounding can create ties. Processing is held constant and excluded, as are tax, refunds, optional charges, annual commitments, and sales predictions. Verify <a href="https://payhip.com/pricing" target="_blank" rel="noreferrer">official Payhip pricing</a> before choosing a plan.</p>
  </div>;
}
type LabKind = "stock" | "cost" | "plan";
function PracticeLab({ store, blocked }: { store: ReturnType<typeof createTrainingStore>; blocked: boolean }) {
  const [kind, setKind] = useState<LabKind>("stock");
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  function select(kind: LabKind) { setKind(kind); }
  const tabs: { kind: LabKind; label: string }[] = [{ kind: "stock", label: "Stock worksheet" }, { kind: "cost", label: "Cost lab" }, { kind: "plan", label: "Plan comparison" }];
  return <section className="training-practice-lab" id="practice-lab"><span className="food-kicker">PRACTICE BEFORE YOU COMMIT</span><h2>Your little operating lab.</h2>
    <p>Use fictional records only. Stock and cost worksheets save when you submit them; lesson answers and reflections save as you edit. Check the device-saving notice above.</p>
    <div className="training-lab-tabs" role="tablist" aria-label="Practice tools">{tabs.map((tab, index) => <button key={tab.kind} id={`${tab.kind}-lab-tab`} role="tab" aria-selected={kind === tab.kind}
      aria-controls={`${tab.kind}-lab`} tabIndex={kind === tab.kind ? 0 : -1} onClick={() => select(tab.kind)} onKeyDown={event => {
        let target = index;
        if (event.key === "ArrowRight") target = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") target = (index + tabs.length - 1) % tabs.length;
        else if (event.key === "Home") target = 0;
        else if (event.key === "End") target = tabs.length - 1;
        else return;
        event.preventDefault(); select(tabs[target].kind); document.getElementById(`${tabs[target].kind}-lab-tab`)?.focus();
      }}>{tab.label}</button>)}</div>
    <div hidden={kind !== "stock"}><StockLab value={snapshot.progress.stock} blocked={blocked} save={stock => store.update(progress => ({ ...progress, stock }))} /></div>
    <div hidden={kind !== "cost"}><CostLab value={snapshot.progress.costs} blocked={blocked} save={costs => store.update(progress => ({ ...progress, costs }))} /></div>
    <div hidden={kind !== "plan"}><PlanLab /></div>
  </section>;
}
export function BusinessTraining({ initialLesson }: { initialLesson?: string | string[] }) {
  const [store] = useState(() => createTrainingStore());
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const selectedInitial = trainingLessons.find(lesson => lesson.id === initialLesson);
  const [selectedId, setSelectedId] = useState(selectedInitial?.id ?? trainingLessons[0].id);
  const [linkWarning, setLinkWarning] = useState(initialLesson !== undefined && !selectedInitial);
  const [resetKey, setResetKey] = useState(0);
  const [notice, setNotice] = useState("");
  const [actionError, setActionError] = useState("");
  const lesson = trainingLessons.find(item => item.id === selectedId);
  if (!lesson) throw new Error("Selected training lesson is missing.");
  const record = snapshot.progress.lessons[lesson.id];
  const complete = trainingLessons.filter(item => lessonComplete(item.id, snapshot.progress.lessons[item.id])).length;
  const blocked = snapshot.status === "invalid";
  const index = trainingLessons.findIndex(item => item.id === selectedId);
  function editRecord(change: (record: TrainingRecord) => TrainingRecord) {
    store.update(progress => ({ ...progress, lessons: { ...progress.lessons, [selectedId]: change(progress.lessons[selectedId]) } }));
  }
  function chooseLesson(id: string) {
    setSelectedId(id); setNotice(""); setLinkWarning(false);
    window.history.replaceState(null, "", `/training?lesson=${encodeURIComponent(id)}#lesson`);
    requestAnimationFrame(() => document.getElementById("lesson-heading")?.focus());
  }
  function download() {
    let url: string | undefined;
    try {
      const blob = new Blob([store.exportData()], { type: "application/json" });
      url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url; anchor.download = blocked ? "socialdesk-training-unreadable-backup.json" : "socialdesk-training-backup.json";
      anchor.click(); setActionError("");
    } catch (error) { setActionError(`Backup could not be downloaded. ${inputError(error)}`); }
    finally { if (url) URL.revokeObjectURL(url); }
  }
  return <div className="food-shell training-page">
    <a href="#training-main" className="food-skip">Skip to training</a>
    <header className="food-header"><Link href="/" className="food-brand"><SocialDeskLogo /></Link><nav aria-label="Training website navigation">
      <Link href="/">Home</Link><Link href="/#platform-playbooks">Launch playbooks</Link><Link href="/demo">Practice demo</Link></nav><Link className="food-button food-dark" href="#lesson">Continue learning <ArrowUpRight size={16} /></Link></header>
    <main id="training-main">
      <section className="training-hero"><div><span className="food-kicker"><GraduationCap size={18} /> SOCIALDESK TRAINING</span><h1>Small lessons.<br /><em>Stronger businesses.</em></h1>
        <p>Understand demand. Prepare your resources. Choose an offer you can actually deliver. A practical learning path from tea-shop operations to digital selling.</p>
        <div className="training-teaser-stats"><span><strong>{trainingLessons.length}</strong> sequenced lessons</span><span><strong>{platformPlaybooks.length}</strong> platforms</span><span><strong>~{trainingMinutes} min</strong> self-paced estimate</span></div>
        <a className="food-button food-coral" href="#lesson">Read. Practise. Review. <BookOpen size={18} /></a></div><div className="training-hero-art"><TrainingArt /><p>Original concept illustration. No issued credentials or platform endorsement.</p></div></section>
      <TrainingCourses active="foundations" />
      <section className="training-device-panel" aria-label="Training progress and device storage">
        <div><h2>Your learning, on this device.</h2><p><strong data-testid="training-completed">{complete} of {trainingLessons.length} lessons complete</strong> · Practice reviewed + all three knowledge answers correct.</p>
          <progress aria-label="Completed training lessons" value={complete} max={trainingLessons.length} />
          <p role="status">{snapshot.status === "saved" ? "Training changes saved on this device." : snapshot.status === "ready" ? "Device storage is ready. No sign-in required." : snapshot.status === "unsaved" ? "Not saved to this device." : "Stored progress could not be restored."}</p></div>
        <div className="training-device-actions"><button onClick={download}><Download size={16} /> Download backup</button><button onClick={() => {
          if (window.confirm("Clear only SocialDesk training progress, reflections, quiz answers, and worksheets on this device? This cannot be undone. Download a backup first.")) {
            if (store.reset()) { setResetKey(key => key + 1); setNotice("Only training data was cleared. Other device data is unchanged."); }
          }
        }}><RotateCcw size={16} /> Clear training data</button></div>
        <p className="training-privacy">Device-only, unencrypted browser storage. Use fictional details, not personal, confidential, payment, or customer information. Shared-device users can read it; private browsing or clearing site data may remove it. No cloud sync, account enrolment, submission API, real orders, payments, messages, or certificates.</p>
        {snapshot.error && <p className="training-error" role="alert">{snapshot.error}</p>}
        {actionError && <p className="training-error" role="alert">{actionError}</p>}
      </section>
      {linkWarning && <p className="training-error training-link-warning" role="alert">Unknown or ambiguous lesson link. The starting lesson is shown instead; no supplied lesson identifier was accepted.</p>}
      {notice && <p className="training-notice" role="status">{notice}</p>}
      <div className="training-layout">
        <aside className="training-syllabus"><h2>Your learning path</h2><p>Start with operations, then compare business models and finish with a launch brief. You can revisit any lesson.</p>
          {(["Operations", "Business models", "Final project"] as const).map(track => <section key={track}><h3>{track}</h3><ol>{trainingLessons.filter(item => item.track === track).map(item => {
            const done = lessonComplete(item.id, snapshot.progress.lessons[item.id]);
            return <li key={item.id}><button aria-current={item.id === selectedId ? "step" : undefined} onClick={() => chooseLesson(item.id)}><span>{done ? <CheckCircle2 size={16} aria-label="Completed" /> : <BookOpen size={16} />}</span><span>{item.title}<small>{item.minutes} min estimate{done ? " · complete" : ""}</small></span></button></li>;
          })}</ol></section>)}
        </aside>
        <article className="training-lesson" id="lesson" aria-labelledby="lesson-heading"><div className="training-lesson-meta"><span>{lesson.track} · Lesson {index + 1}/{trainingLessons.length}</span><span>~{lesson.minutes} min</span></div>
          <h2 id="lesson-heading" tabIndex={-1}>{lesson.title}</h2><div className="training-outcomes"><h3>By the end, you can</h3><ul>{lesson.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul></div>
          {lesson.concepts.map(concept => <section className="training-concept" key={concept.title}><h3>{concept.title}</h3><p>{concept.copy}</p></section>)}
          <aside className="training-example"><strong>Make it concrete</strong><p>{lesson.example}</p></aside>
          {lesson.goal && <section className="training-platforms"><h3>Compare the relevant platforms</h3><p>Independent educational references—not integrations or endorsements. Current prices and eligibility require checking with the provider.</p>
            {trainingPlatforms(lesson.goal).map(platform => <details key={platform.id}><summary>{platform.name} <span>{platform.metric}</span></summary><p>{platform.strategy}</p><p><strong>Check:</strong> {platform.caveat}</p>
              <div className="training-source-links"><a href={platform.reference ?? platform.url} target="_blank" rel="noreferrer">Official {platform.name} source <ArrowUpRight size={14} /></a><Link href={`/#platform-${platform.id}`}>Read the launch playbook</Link></div>
            </details>)}</section>}
          <TrainingPracticeCheck key={lesson.id} lesson={lesson} record={record} blocked={blocked} change={editRecord} />
          <div className="training-lesson-pagination"><button disabled={index === 0} onClick={() => chooseLesson(trainingLessons[index - 1].id)}>Previous lesson</button><button disabled={index === trainingLessons.length - 1} onClick={() => chooseLesson(trainingLessons[index + 1].id)}>Next lesson <ArrowUpRight size={16} /></button></div>
        </article>
      </div>
      <PracticeLab key={resetKey} store={store} blocked={blocked} />
      {complete === trainingLessons.length && <section className="training-completion" aria-label="Course completion"><GraduationCap size={32} /><h2>Your practice path is complete.</h2><p>You reviewed {complete} exercises and passed all knowledge checks on this device. Download your work and use the launch brief to plan a small test. This is self-study completion, not an accredited award or a guarantee of business results.</p></section>}
      <section className="training-provenance"><h2>What this learning area is based on</h2><p>Original instructional content adapted from the supplied tea-shop account and ten-category platform notes. The case observations have not been independently verified. Platform notes carried a supplied research date of 31 October 2026; SocialDesk has not independently reverified their quoted schedules for this module. All financial examples are dated assumptions, not live rates or financial advice. Use the official sources before a real launch.</p>
        <p>Platform names identify services discussed. SocialDesk does not operate these platforms; inclusion does not imply endorsement, partnership, or integration. No affiliate monetisation is introduced here. If a commercial relationship is introduced later, disclose it near the relevant recommendation and keep integration status separate.</p>
        <Link href="/#platform-playbooks" className="training-text-link">Explore all 28 launch playbooks <ArrowUpRight size={16} /></Link>
      </section>
    </main><footer className="food-footer"><Link href="/" className="food-brand"><SocialDeskLogo /></Link><p>Learn small. Operate thoughtfully.</p><div><Link href="/">Home</Link><Link href="/demo">Practice demo</Link><Link href="/#platform-playbooks">Launch playbooks</Link></div><small>Public self-study · Device-local progress · No accreditation</small></footer>
  </div>;
}
