"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, Download, Network, RotateCcw, Users } from "lucide-react";
import { ZodError } from "zod";
import { SocialDeskLogo } from "./socialdesk-logo";
import { TrainingCourses } from "./training-courses";
import { TrainingPracticeCheck } from "./training-practice-check";
import { gradeQuestions, type TrainingRecord } from "@/lib/business-training";
import { modernLessonGuides, type ModernLessonGuide } from "@/lib/modern-sales-guides";
import {
  modernCourse, modernLessons, modernModules, modernWorkshops, salesChannels, lifecycleStages,
  teamRoles, roleResponsibilities, salesCases, marketEvidence, courseSources, finalQuestions, metricDefinitions, salesGlossary
} from "@/lib/modern-sales-course";
import {
  createModernStore, modernCompletion, modernLessonComplete, workshopProblems, modernMetricAnalysis,
  parseMetricDraft, modernBrief, type ModernProgress, type StagePlan, type JourneyTouch, type ModernMetrics
} from "@/lib/modern-sales-training";

type ModernStore = ReturnType<typeof createModernStore>;
function LessonFieldGuide({ guide }: { guide: ModernLessonGuide }) {
  return <div className="modern-field-guide">
    <section className="modern-worked-example" aria-labelledby="modern-example-heading">
      <span className="food-kicker">WORKED EXAMPLE · FICTIONAL PRACTICE</span><h3 id="modern-example-heading">{guide.example.title}</h3>
      <p className="modern-guide-boundary">An original teaching scenario, not a reported brand result, live integration, or independently verified outcome.</p>
      <p>{guide.example.situation}</p><ol className="modern-guide-decisions">{guide.example.decisions.map(decision => <li key={decision.title}><h4>{decision.title}</h4><p>{decision.copy}</p></li>)}</ol>
      <div className="modern-guide-debrief"><h4>What to take from the example</h4><p>{guide.example.debrief}</p></div>
    </section>
    <section className="modern-runbook" aria-labelledby="modern-runbook-heading"><span className="food-kicker">FROM PRINCIPLE TO ACTION</span><h3 id="modern-runbook-heading">Your five-step operational runbook</h3>
      <p>Adapt the sequence to the actual offer, permissions, supported capabilities, and team capacity. These are planning instructions, not automated platform actions.</p>
      <ol>{guide.runbook.map(step => <li key={step.title}><h4>{step.title}</h4><p>{step.copy}</p></li>)}</ol>
    </section>
    <details className="modern-facilitator modern-failure-guide"><summary>Diagnose common problems and plan a recovery</summary>
      <p>Use these patterns as investigation prompts, not proof of a single root cause. Verify the facts before making an operational change.</p>
      <dl>{guide.failures.map(failure => <div className="modern-failure-pattern" key={failure.symptom}><dt>{failure.symptom}</dt><dd><p><strong>What to investigate:</strong> {failure.diagnosis}</p><p><strong>Response to test:</strong> {failure.response}</p></dd></div>)}</dl>
    </details>
    <details className="modern-facilitator modern-application-guide"><summary>Apply to B2C/B2B and take a reusable job aid</summary>
      <div className="modern-guide-applications"><section><h4>Consumer context</h4><p>{guide.application.consumer}</p></section><section><h4>Business-account context</h4><p>{guide.application.business}</p></section></div>
      <h4>Copy and adapt this planning template</h4><p>Use fictional references in training. In a real workflow, verify purpose, access, and the minimum information required by the next owner.</p>
      <pre className="modern-job-aid">{guide.jobAid}</pre>
    </details>
  </div>;
}
function errorText(error: unknown) {
  return error instanceof ZodError ? error.issues.map(issue => `${issue.path.join(".")}: ${issue.message}`).join(" ") : error instanceof Error ? error.message : "The training action failed. Review your input.";
}
function ProvidedSource({ id }: { id: string | null }) {
  if (id === null) return <span className="modern-source-gap">No direct source supplied</span>;
  const source = courseSources.find(item => item.id === id);
  if (!source) throw new Error("Unknown course source reference.");
  return <a href={source.url} target="_blank" rel="noreferrer">{source.title} <ArrowUpRight size={13} /></a>;
}
function ChannelPlanner({ progress, store, blocked }: { progress: ModernProgress; store: ModernStore; blocked: boolean }) {
  const [active, setActive] = useState("");
  const [error, setError] = useState("");
  const current = progress.selectedChannels.includes(active) ? active : progress.selectedChannels[0];
  function edit(id: string, stage: typeof lifecycleStages[number]["id"], change: (plan: StagePlan) => StagePlan) {
    store.update(p => ({ ...p, channelPlans: { ...p.channelPlans, [id]: { ...p.channelPlans[id], [stage]: change(p.channelPlans[id][stage]) } },
      workshops: { ...p.workshops, channels: { ...p.workshops.channels, reviewed: false } } }));
  }
  return <div className="modern-channel-planner"><h3>Choose two or three primary channels</h3><p>These categories overlap: a live format and its host platform are not automatically independent bets. Choices here are planning exercises, not account connections.</p>
    <fieldset disabled={blocked} className="training-form-fields"><legend className="training-sr">Primary channel shortlist</legend><div className="modern-channel-choices">{salesChannels.map(channel => <label key={channel.id}>
      <input type="checkbox" checked={progress.selectedChannels.includes(channel.id)} onChange={() => {
        const chosen = progress.selectedChannels.includes(channel.id);
        if (!chosen && progress.selectedChannels.length === 3) { setError("Choose at most three primary channels. Remove a choice before adding another."); return; }
        store.update(p => ({ ...p, selectedChannels: chosen ? p.selectedChannels.filter(id => id !== channel.id) : [...p.selectedChannels, channel.id],
          workshops: { ...p.workshops, channels: { ...p.workshops.channels, reviewed: false } } })); setError("");
      }} />{channel.name}</label>)}</div></fieldset>
    {error && <p className="training-error" role="alert">{error}</p>}
    {current ? <><label>Edit selected channel<select value={current} disabled={blocked} onChange={event => setActive(event.target.value)}>{progress.selectedChannels.map(id => <option value={id} key={id}>{salesChannels.find(channel => channel.id === id)?.name}</option>)}</select></label>
      <p className="modern-form-hint">For each stage: action ≥40 characters, planned tool ≥2, minimum context ≥20. Use fictional roles and data.</p>
      {lifecycleStages.map(stage => { const plan = progress.channelPlans[current][stage.id]; return <fieldset disabled={blocked} className="modern-stage-plan" key={stage.id}><legend>{stage.title}</legend>
        <label>{stage.title} action<textarea maxLength={1000} rows={3} value={plan.action} onChange={event => { const action = event.target.value; edit(current, stage.id, previous => ({ ...previous, action })); }} /></label>
        <div className="training-input-grid"><label>{stage.title} owner<select value={plan.owner} onChange={event => {
          const owner = teamRoles.find(role => role === event.target.value);
          if (!owner) { setError("Choose a listed team role."); return; }
          edit(current, stage.id, previous => ({ ...previous, owner })); setError("");
        }}>{teamRoles.map(role => <option key={role}>{role}</option>)}</select></label>
          <label>{stage.title} planned tool<input value={plan.tool} maxLength={120} onChange={event => { const tool = event.target.value; edit(current, stage.id, previous => ({ ...previous, tool })); }} /></label></div>
        <label>{stage.title} minimum handoff context<textarea value={plan.context} maxLength={1000} rows={2} onChange={event => { const context = event.target.value; edit(current, stage.id, previous => ({ ...previous, context })); }} /></label>
      </fieldset>; })}</> : <p role="status">No channels selected yet. Choose two or three to build their five-stage plans.</p>}
  </div>;
}
function JourneyEditor({ progress, store, blocked }: { progress: ModernProgress; store: ModernStore; blocked: boolean }) {
  const [error, setError] = useState("");
  function edit(index: number, change: (touch: JourneyTouch) => JourneyTouch) {
    store.update(p => ({ ...p, journey: p.journey.map((touch, i) => i === index ? change(touch) : touch),
      workshops: { ...p.workshops, journey: { ...p.workshops.journey, reviewed: false } } }));
  }
  return <section className="modern-journey"><h3>One demo customer. Context at every touch.</h3><p><strong>DEMO-CUSTOMER-001</strong> is a synthetic reference. Use 3–8 practice touches across three distinct channels. Never enter real emails, phone numbers, account details, or support history.</p>
    {progress.journey.map((touch, index) => <fieldset disabled={blocked} className="modern-touch" key={index}><legend>Touch {index + 1}</legend><div className="training-input-grid">
      <label>Touch {index + 1} channel<select value={touch.channel ?? ""} onChange={event => {
        const channel = salesChannels.find(item => item.id === event.target.value);
        if (!channel) { setError("Choose a listed channel for this touch."); return; }
        edit(index, previous => ({ ...previous, channel: channel.id })); setError("");
      }}><option value="" disabled>Choose a channel</option>{salesChannels.map(channel => <option value={channel.id} key={channel.id}>{channel.name}</option>)}</select></label>
      <label>Touch {index + 1} stage<select value={touch.stage} onChange={event => {
        const stage = lifecycleStages.find(item => item.id === event.target.value);
        if (!stage) { setError("Choose a listed lifecycle stage."); return; }
        edit(index, previous => ({ ...previous, stage: stage.id })); setError("");
      }}>{lifecycleStages.map(stage => <option value={stage.id} key={stage.id}>{stage.title}</option>)}</select></label>
      <label>Touch {index + 1} owner<select value={touch.owner} onChange={event => {
        const owner = teamRoles.find(role => role === event.target.value);
        if (!owner) { setError("Choose a listed role."); return; }
        edit(index, previous => ({ ...previous, owner })); setError("");
      }}>{teamRoles.map(role => <option key={role}>{role}</option>)}</select></label></div>
      <label>Touch {index + 1} readiness trigger (≥20 characters)<textarea rows={2} maxLength={600} value={touch.trigger} onChange={event => { const trigger = event.target.value; edit(index, previous => ({ ...previous, trigger })); }} /></label>
      <label>Touch {index + 1} minimum context (≥40 characters)<textarea rows={3} maxLength={1500} value={touch.context} onChange={event => { const context = event.target.value; edit(index, previous => ({ ...previous, context })); }} /></label>
      <label>Touch {index + 1} permission scope<select value={touch.permission} onChange={event => {
        const value = event.target.value;
        if (value !== "unknown" && value !== "service-only" && value !== "marketing-permitted" && value !== "opted-out") { setError("Choose a listed permission scope."); return; }
        edit(index, previous => ({ ...previous, permission: value })); setError("");
      }}><option value="unknown">Unknown—not ready for review</option><option value="service-only">Service purpose only</option><option value="marketing-permitted">Appropriate marketing permission recorded</option><option value="opted-out">Marketing opted out; service context only</option></select></label>
      <label>Touch {index + 1} human / operational fallback (≥20 characters)<textarea rows={2} maxLength={600} value={touch.fallback} onChange={event => { const fallback = event.target.value; edit(index, previous => ({ ...previous, fallback })); }} /></label>
      <button disabled={progress.journey.length <= 3} type="button" onClick={() => store.update(p => ({ ...p, journey: p.journey.filter((_, i) => i !== index), workshops: { ...p.workshops, journey: { ...p.workshops.journey, reviewed: false } } }))}>Remove touch {index + 1}</button>
    </fieldset>)}
    <button type="button" disabled={blocked || progress.journey.length >= 8} onClick={() => store.update(p => ({ ...p, journey: [...p.journey, { channel: null, stage: "support", owner: "Support and community lead", trigger: "", context: "", permission: "unknown", fallback: "" }], workshops: { ...p.workshops, journey: { ...p.workshops.journey, reviewed: false } } }))}>Add practice touch</button>
    <p className="modern-form-hint">A marketing touch requires marketing-permitted scope. Service-only enquiries and marketing opt-outs do not authorise promotional follow-up.</p>
    {error && <p className="training-error" role="alert">{error}</p>}
  </section>;
}
function Workshop({ id, progress, store, blocked }: { id: string; progress: ModernProgress; store: ModernStore; blocked: boolean }) {
  const definition = modernWorkshops.find(workshop => workshop.id === id);
  if (!definition) throw new Error("Unknown course workshop.");
  const record = progress.workshops[id];
  const problems = workshopProblems(progress, id);
  return <section className="training-practice-lab modern-workshop" id="modern-workshop" aria-labelledby="modern-workshop-heading"><span className="food-kicker"><Users size={16} /> MODULE WORKSHOP · ~{definition.minutes} MIN</span>
    <h2 id="modern-workshop-heading" tabIndex={-1}>{definition.title}</h2><p>Work solo or use the facilitator discussion. Drafts save as you edit. Review only after checking the content against the instructions; field length is not an independent assessment.</p>
    <ol className="modern-workshop-instructions">{definition.instructions.map(instruction => <li key={instruction}>{instruction}</li>)}</ol>
    <details className="modern-facilitator"><summary>Facilitator prompts and team roles</summary><ul>{definition.discussion.map(prompt => <li key={prompt}>{prompt}</li>)}</ul>
      <div className="modern-role-grid">{teamRoles.map((role, index) => <div key={role}><h4>{role}</h4><p>{roleResponsibilities[index]}</p></div>)}</div><p>Finish by checking the worksheet, discussing one risk, and agreeing the next owner. No participant names or attendance records are collected.</p></details>
    {id === "channels" && <ChannelPlanner progress={progress} store={store} blocked={blocked} />}
    {id === "journey" && <JourneyEditor progress={progress} store={store} blocked={blocked} />}
    <fieldset disabled={blocked} className="training-form-fields"><legend className="training-sr">{definition.title} worksheet</legend>
      <div className={id === "rollout" ? "modern-rollout-fields" : ""}>{definition.fields.map(field => <div className="modern-workshop-field" key={field.id}>
        <label htmlFor={`workshop-${id}-${field.id}`}>{field.label}</label><p>{field.prompt} Minimum {field.minimum} characters.</p>
        <textarea id={`workshop-${id}-${field.id}`} rows={field.id.endsWith("-owner") ? 2 : 4} maxLength={4000} value={record.values[field.id]} onChange={event => {
          const value = event.target.value; store.update(p => ({ ...p, workshops: { ...p.workshops, [id]: { reviewed: false, values: { ...p.workshops[id].values, [field.id]: value } } } }));
        }} /></div>)}</div>
      <label className="training-review-check"><input type="checkbox" disabled={problems.length > 0} checked={record.reviewed} onChange={event => {
        const reviewed = event.target.checked; store.update(p => ({ ...p, workshops: { ...p.workshops, [id]: { ...p.workshops[id], reviewed } } }));
      }} />I reviewed this complete workshop against all instructions and permission/source checks.</label>
    </fieldset>
    <p role="status">{record.reviewed ? "Workshop self-review recorded." : `${problems.length} required field or planning checks remain before self-review.`}</p>
    {problems.length > 0 && <details className="modern-missing"><summary>Show remaining workshop requirements</summary><ul>{problems.map((problem, index) => <li key={index}>{problem}</li>)}</ul></details>}
  </section>;
}
const metricFields: { key: keyof ModernMetrics; label: string; money?: boolean }[] = [
  { key: "visitors", label: "Eligible paid-campaign visitors" }, { key: "leads", label: "Permitted paid-campaign leads" },
  { key: "leadBuyers", label: "Those leads with a first purchase" }, { key: "orders", label: "Original attributed paid orders" },
  { key: "revenue", label: "Gross attributed order revenue (USD)", money: true }, { key: "adSpend", label: "Matching ad spend (USD)", money: true },
  { key: "returns", label: "Returned original orders" }, { key: "delivered", label: "Delivered original orders" },
  { key: "onTime", label: "On-time delivered orders" }, { key: "onboardingEligible", label: "Eligible first-use customers" },
  { key: "onboarded", label: "Customers reaching first success" }, { key: "repeatEligible", label: "Eligible repeat-purchase cohort" },
  { key: "repeatBuyers", label: "Repeat buyers in that cohort" }, { key: "tickets", label: "Support tickets in the review window" },
  { key: "responded", label: "Tickets with a first response" }, { key: "responseMinutes", label: "Total first-response minutes (responded tickets)" },
  { key: "resolved", label: "Resolved tickets" }, { key: "resolutionMinutes", label: "Total resolution minutes (resolved tickets)" }
];
function metricDraft(input: ModernMetrics) {
  return Object.fromEntries(metricFields.map(field => [field.key, field.money ? (input[field.key] / 100).toFixed(2) : String(input[field.key])]));
}
function MetricLab({ value, save, blocked }: { value: ModernMetrics; save: (metrics: ModernMetrics) => boolean; blocked: boolean }) {
  const [draft, setDraft] = useState(() => metricDraft(value));
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const serialized = JSON.stringify(value);
  const [loaded, setLoaded] = useState(serialized);
  if (loaded !== serialized) { setLoaded(serialized); if (!dirty) setDraft(metricDraft(value)); }
  return <section className="training-practice-lab" id="modern-metrics" aria-labelledby="modern-metrics-heading"><span className="food-kicker">FICTIONAL MEASUREMENT LAB</span><h2 id="modern-metrics-heading">Make the denominator visible.</h2>
    <p>Use one labelled paid-campaign window for visitors, leads, orders, revenue, and spend. Delivery, first-use, retention, and support fields need their respective matching eligible cohorts. Figures are fictional, gross revenue excludes taxes/refund adjustments, and attribution is not causal proof.</p>
    <form onSubmit={event => {
      event.preventDefault(); try { const metrics = parseMetricDraft(draft); if (save(metrics)) { setDirty(false); setError(""); } } catch (error) { setError(errorText(error)); }
    }}><fieldset className="training-form-fields" disabled={blocked}><legend className="training-sr">Fictional modern-sales metric inputs</legend><div className="training-input-grid">{metricFields.map(field => <label key={field.key}>{field.label}
      <input type="number" required min="0" max={field.money ? 10000000 : 1000000} step={field.money ? 0.01 : 1} value={draft[field.key]} onChange={event => { setDraft({ ...draft, [field.key]: event.target.value }); setDirty(true); }} /></label>)}</div><button type="submit" className="food-button food-coral">Calculate and save metric worksheet</button></fieldset></form>
    {error && <p className="training-error" role="alert">{error}</p>}
    {dirty ? <p role="status">Unsaved metric edits. Calculate and save to see the new results.</p> : <><div className="training-results modern-metric-results">{modernMetricAnalysis(value).map(metric => <div key={metric.id}><span>{metric.label}</span>
      <strong data-metric={metric.id}>{metric.value === null ? "Not measurable" : `${metric.unit === "USD" ? "$" : ""}${metric.value.toFixed(2)}${metric.unit === "USD" ? "" : ` ${metric.unit}`}`}</strong><small>{metric.value === null ? "Denominator is zero—not zero performance." : "Fictional inputs; scope must match."}</small></div>)}</div>
      <p className="training-lab-note">{value.tickets - value.responded} unanswered tickets; {value.tickets - value.resolved} unresolved tickets. Response and resolution means exclude these cases—do not hide the backlog. ROAS is gross attributed revenue/spend, not profit. No lifetime-value or creator-incrementality claim can be derived from this worksheet.</p></>}
    <details className="modern-facilitator"><summary>Metric definitions across all five stages</summary><div className="training-table-wrap"><table className="modern-reference-table"><thead><tr><th>Stage</th><th>Measure</th><th>Definition and caveat</th></tr></thead><tbody>{metricDefinitions.map(([stage, label, definition]) => <tr key={label}><td>{stage}</td><th scope="row">{label}</th><td>{definition}</td></tr>)}</tbody></table></div></details>
  </section>;
}
function EvidenceLibrary({ caseSearch, setCaseSearch }: { caseSearch: string; setCaseSearch: (value: string) => void }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const evidence = marketEvidence.filter(row => (type === "all" || row.type === type) && `${row.metric} ${row.figure} ${row.scope}`.toLowerCase().includes(search.trim().toLowerCase()));
  const cases = salesCases.filter(item => `${item.name} ${item.kind} ${item.claim} ${item.lesson}`.toLowerCase().includes(caseSearch.trim().toLowerCase()));
  return <section className="training-practice-lab modern-evidence" id="modern-evidence"><span className="food-kicker">READ THE CLAIM. CHECK THE EVIDENCE.</span><h2>Market context and reported cases.</h2>
    <p className="training-lab-note">All figures and case claims below come from the supplied guide dated {modernCourse.sourceDate}. SocialDesk has not independently reverified them. References may be related articles rather than direct proof; missing sources remain visible. Do not add these unlike measures or quote them externally without primary verification.</p>
    <div className="training-input-grid"><label>Search supplied market evidence<input type="search" maxLength={120} value={search} onChange={event => setSearch(event.target.value)} /></label>
      <label>Evidence classification<select value={type} onChange={event => setType(event.target.value)}><option value="all">All supplied classifications</option>{[...new Set(marketEvidence.map(row => row.type))].map(kind => <option key={kind}>{kind}</option>)}</select></label></div>
    <p role="status">{evidence.length} of {marketEvidence.length} supplied market rows.</p>
    {evidence.length ? <div className="training-table-wrap" tabIndex={0} aria-label="Scrollable supplied market evidence"><table className="modern-reference-table"><caption>Source classifications, not independent verification. Rows are not additive.</caption><thead><tr><th>Measure / period</th><th>Supplied figure</th><th>Classification / scope</th><th>Reference / limitation</th></tr></thead>
      <tbody>{evidence.map(row => <tr key={row.id}><th scope="row">{row.metric}<small>{row.period}</small></th><td>{row.figure}</td><td>{row.type}<p>{row.scope}</p></td><td><ProvidedSource id={row.source} /><p>{row.limit}</p></td></tr>)}</tbody></table></div> : <p>No supplied evidence matches. Change the search or classification.</p>}
    <div className="modern-case-heading"><h3>Reported opportunities, cautions, and evidence gaps</h3><label>Search reported cases<input type="search" maxLength={120} value={caseSearch} placeholder="Try Thrasio, community, or evidence gap" onChange={event => setCaseSearch(event.target.value)} /></label></div><p role="status">{cases.length} of {salesCases.length} reported case entries.</p>
    <div className="modern-case-grid">{cases.map(item => <details key={item.id} id={`sales-case-${item.id}`} className="modern-case"><summary><span>{item.kind}</span><strong>{item.name}</strong></summary><p><strong>Supplied claim:</strong> {item.claim}</p><p><strong>Learning hypothesis:</strong> {item.lesson}</p><p className="modern-source-gap"><strong>Limit:</strong> {item.limit}</p>
      <div className="training-source-links">{item.sources.length ? item.sources.map(id => <ProvidedSource id={id} key={id} />) : <ProvidedSource id={null} />}</div><small>Provided reference only; not independently checked.</small></details>)}</div>
    {!cases.length && <p>No reported cases match this search.</p>}
    <details className="modern-facilitator"><summary>All references supplied with the guide</summary><ul>{courseSources.map(source => <li key={source.id}><ProvidedSource id={source.id} /></li>)}</ul><p>The referenced shared authoring document was not provided as an accessible source. No absent case details have been reconstructed.</p></details>
  </section>;
}
function FinalAssessment({ progress, store, blocked }: { progress: ModernProgress; store: ModernStore; blocked: boolean }) {
  const [error, setError] = useState("");
  const grade = gradeQuestions(finalQuestions, progress.final.answers);
  return <section id="modern-final" className="training-practice-lab modern-final"><span className="food-kicker">BRING THE WHOLE JOURNEY TOGETHER</span><h2>Final knowledge check</h2><p>Answer all eight questions. The pass threshold is 7 of 8 correct. Retry with the explanations. Full course completion also requires all 19 lesson checks and seven self-reviewed workshops.</p>
    <form onSubmit={event => {
      event.preventDefault();
      if (grade.answered !== 8) { setError("Answer all eight final questions before submitting."); return; }
      store.update(p => ({ ...p, final: { ...p.final, submitted: true } })); setError("");
    }}>{finalQuestions.map((question, index) => <fieldset className="training-question" key={index} disabled={blocked}><legend>{index + 1}. {question.prompt}</legend>{question.options.map((option, answer) => <label key={option}>
      <input type="radio" name={`modern-final-${index}`} checked={progress.final.answers[index] === answer} onChange={() => store.update(p => ({ ...p, final: { submitted: false, answers: p.final.answers.map((value, i) => i === index ? answer : value) } }))} />{option}</label>)}
      {progress.final.submitted && <p className={progress.final.answers[index] === question.answer ? "training-correct" : "training-warning"}>{progress.final.answers[index] === question.answer ? "Correct. " : "Review this. "}{question.explanation}</p>}</fieldset>)}
      {error && <p role="alert" className="training-error">{error}</p>}<button className="food-button food-coral" type="submit" disabled={blocked}>Check final answers</button></form>
    {progress.final.submitted && <p role="status" data-testid="modern-final-result" className="training-quiz-result">{grade.correct} of 8 correct. {grade.correct >= 7 ? "Final knowledge check passed." : "Review the explanations and retry."}</p>}
  </section>;
}
function Glossary() {
  const [query, setQuery] = useState("");
  const terms = salesGlossary.filter(([term, definition]) => `${term} ${definition}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="training-practice-lab" id="modern-glossary"><span className="food-kicker">THE WORKING VOCABULARY</span><h2>Glossary</h2><label>Search training glossary<input type="search" value={query} maxLength={120} onChange={event => setQuery(event.target.value)} /></label>
    <dl className="modern-glossary">{terms.map(([term, definition]) => <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl>{!terms.length && <p role="status">No glossary terms match this search.</p>}
  </section>;
}
export function ModernSalesTraining({ initialLesson }: { initialLesson?: string | string[] }) {
  const [store] = useState(() => createModernStore());
  const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const validInitial = modernLessons.find(lesson => lesson.id === initialLesson);
  const [selected, setSelected] = useState<string | null>(validInitial?.id ?? null);
  const [linkWarning, setLinkWarning] = useState(initialLesson !== undefined && !validInitial);
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");
  const [caseSearch, setCaseSearch] = useState("");
  const [stage, setStage] = useState<typeof lifecycleStages[number]>(lifecycleStages[0]);
  const [reset, setReset] = useState(0);
  const progress = snapshot.progress;
  const lesson = modernLessons.find(item => item.id === (selected ?? progress.lastLesson));
  if (!lesson) throw new Error("Selected modern-sales lesson is missing.");
  const guide = modernLessonGuides[lesson.id];
  if (!guide) throw new Error("Selected modern-sales lesson has no field guide.");
  const lessonId = lesson.id;
  const index = modernLessons.findIndex(item => item.id === lesson.id);
  const blocked = snapshot.status === "invalid";
  const completion = modernCompletion(progress);
  const channel = lesson.channel ? salesChannels.find(item => item.id === lesson.channel) : undefined;
  function choose(id: string) {
    setSelected(id); setLinkWarning(false); store.update(p => ({ ...p, lastLesson: id }));
    window.history.replaceState(null, "", `/training/modern-sales?lesson=${encodeURIComponent(id)}#modern-lesson`);
    requestAnimationFrame(() => document.getElementById("modern-lesson-heading")?.focus());
  }
  function editRecord(change: (record: TrainingRecord) => TrainingRecord) {
    store.update(p => ({ ...p, lastLesson: lessonId, lessons: { ...p.lessons, [lessonId]: change(p.lessons[lessonId]) } }));
  }
  function download(kind: "backup" | "brief") {
    let url: string | undefined;
    try {
      if (kind === "brief" && blocked) throw new Error("A practice brief cannot be generated until saved work is readable. Raw backup remains available where the stored bytes can be accessed.");
      const content = kind === "backup" ? store.exportData() : modernBrief(progress);
      url = URL.createObjectURL(new Blob([content], { type: kind === "backup" ? "application/json" : "text/markdown;charset=utf-8" }));
      const anchor = document.createElement("a"); anchor.href = url; anchor.download = kind === "backup" ? "modern-sales-training-backup.json" : "modern-sales-practice-brief.md"; anchor.click(); setActionError("");
    } catch (error) { setActionError(`Download failed. ${errorText(error)}`); }
    finally { if (url) URL.revokeObjectURL(url); }
  }
  return <div className="food-shell training-page modern-sales-page"><a className="food-skip" href="#modern-lesson">Skip to modern sales lesson</a>
    <header className="food-header"><Link href="/" className="food-brand"><SocialDeskLogo /></Link><nav aria-label="Modern sales navigation"><Link href="/training">Foundations</Link><a href="#training-courses">Courses</a><a href="#modern-evidence">Evidence</a><a href="#modern-glossary">Glossary</a></nav><a className="food-button food-dark" href="#modern-lesson">Continue course <ArrowUpRight size={16} /></a></header>
    <main><section className="training-hero modern-hero"><div><span className="food-kicker"><Network size={18} /> MODERN SALES CHANNELS</span><h1>From first hello<br /><em>to next purchase.</em></h1><p>A full lead-to-support training path for sales, marketing, community, fulfilment, and support teams. Learn the channel. Design the handoff. Deliver the promise.</p>
      <div className="training-teaser-stats"><span><strong>7</strong> modules</span><span><strong>{modernLessons.length}</strong> lessons</span><span><strong>~6 hours</strong> reading + workshops</span></div><a className="food-button food-coral" href="#modern-lesson">Continue to the lesson <BookOpen size={18} /></a></div>
      <div className="modern-journey-art"><span className="food-kicker">ONE VERIFIED RECORD. FIVE RESPONSIBILITIES.</span><div className="modern-stage-nodes">{lifecycleStages.map((item, index) => <button key={item.id} aria-pressed={stage.id === item.id} onClick={() => setStage(item)}><span>0{index + 1}</span>{item.title}</button>)}</div><div className="modern-stage-explainer" role="status"><strong>{stage.title}</strong><p>{stage.question}</p></div><p className="modern-art-note">Marketing feeds discovery and retention. Support feeds content and product improvements. This diagram is a learning model, not a connected customer system.</p></div>
    </section><TrainingCourses active="modern" />
      <section className="training-device-panel" aria-label="Modern sales progress and device storage"><div><h2>Your team&apos;s playbook. Your device&apos;s practice.</h2><p><strong data-testid="modern-completed">{completion.lessons} of 19 lesson checks</strong> · <strong data-testid="modern-workshops-completed">{completion.workshops} of 7 workshops reviewed</strong></p>
        <progress aria-label="Modern sales lesson checks" value={completion.lessons} max={19} /><p role="status">{snapshot.status === "saved" ? "Modern sales changes saved on this device." : snapshot.status === "ready" ? "Device storage is ready. Each course has its own key." : snapshot.status === "unsaved" ? "Work is in memory, not saved to this device." : "Stored course work could not be restored."}</p></div>
        <div className="training-device-actions"><button onClick={() => download("backup")}><Download size={16} /> Download course backup</button><button disabled={blocked} onClick={() => download("brief")}><Download size={16} /> Download practice brief</button><button onClick={() => {
          if (window.confirm("Clear only Modern Sales Channels course data on this device? Business Foundations and other data will remain unchanged. Download a backup first.")) {
            if (store.reset()) { setSelected(null); setReset(value => value + 1); setNotice("Only Modern Sales Channels data was cleared. Business Foundations work is unchanged."); setActionError(""); }
          }
        }}><RotateCcw size={16} /> Clear this course data</button></div>
        <p className="training-privacy">Public self-study. Drafts and checks use unencrypted device-only browser storage; metrics save on calculation. Use fictional information only. No shared team accounts, cloud sync, attendance tracking, certificates, real customer records, messages, purchases, integrations, or enrolment API. Shared-device users can read local work. Clearing site data/private browsing may remove it.</p>
        {snapshot.error && <p role="alert" className="training-error">{snapshot.error}</p>}{actionError && <p role="alert" className="training-error">{actionError}</p>}</section>
      {notice && <p className="training-notice" role="status">{notice}</p>}
      <div className="training-layout"><aside className="training-syllabus modern-syllabus"><h2>Seven-module learning path</h2><p>Complete the lessons, then each module workshop. You can revisit any lesson. Resume uses this course&apos;s last visited lesson.</p>
        {modernModules.map((module, moduleIndex) => <details key={module.id} open={lesson.module === module.id}><summary><span>0{moduleIndex + 1}</span>{module.title}<small>{modernLessons.filter(item => item.module === module.id && modernLessonComplete(item.id, progress.lessons[item.id])).length}/{modernLessons.filter(item => item.module === module.id).length} lesson checks</small></summary><ol>{modernLessons.filter(item => item.module === module.id).map(item => <li key={item.id}><button aria-current={lesson.id === item.id ? "step" : undefined} onClick={() => choose(item.id)}>{modernLessonComplete(item.id, progress.lessons[item.id]) ? <CheckCircle2 size={16} /> : <BookOpen size={16} />}<span>{item.title}<small>~{item.minutes} min lesson</small></span></button></li>)}</ol></details>)}
        <div className="modern-study-links"><a href="#modern-workshop">Current workshop</a><a href="#modern-metrics">Metric lab</a><a href="#modern-final">Final assessment</a></div>
      </aside>
        <article className="training-lesson" id="modern-lesson" aria-labelledby="modern-lesson-heading"><div className="training-lesson-meta"><span>Lesson {index + 1}/19 · {modernModules.find(module => module.id === lesson.module)?.title}</span><span>~{lesson.minutes} min</span></div>
          {linkWarning && <p className="training-error modern-link-warning" role="alert">Unknown or ambiguous lesson link. The saved/default lesson is shown; no unrecognised lesson identifier was accepted.</p>}
          <h2 id="modern-lesson-heading" tabIndex={-1}>{lesson.title}</h2><div className="training-outcomes"><h3>By the end, you can</h3><ul>{lesson.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul></div>
          <a href="#modern-reflection" className="training-text-link modern-practice-shortcut">Jump to this lesson&apos;s practice</a>
          {lesson.concepts.map(concept => <section className="training-concept" key={concept.title}><h3>{concept.title}</h3><p>{concept.copy}</p></section>)}
          {channel && <section className="modern-channel-playbook" aria-label={`${channel.name} five-stage playbook`}><h3>The complete five-stage playbook</h3><div className="modern-lifecycle-table">{lifecycleStages.map((stage, i) => <div key={stage.id}><h4>{stage.title}</h4><p>{channel.stages[i]}</p></div>)}</div>
            <h4>Reported case prompts</h4>{channel.caseIds.length ? channel.caseIds.map(id => { const item = salesCases.find(item => item.id === id); if (!item) throw new Error("Unknown channel case."); return <div className="training-example" key={id}><strong>{item.name} · {item.kind}</strong><p>{item.claim}</p><p>{item.limit}</p><a href={`#sales-case-${item.id}`} onClick={() => setCaseSearch("")} className="training-text-link">Inspect the case and supplied references</a></div>; }) : <p>The guide found no verified brand-level sales result for this channel. Design a small pilot; do not fabricate a success example.</p>}
          </section>}
          {lesson.id === "segments" && <div className="training-table-wrap"><table className="modern-reference-table"><caption>Adapt responsibilities to the buyer, not just the checkout theme.</caption><thead><tr><th>Stage</th><th>B2C emphasis</th><th>B2B emphasis</th></tr></thead><tbody>{lifecycleStages.map((stage, i) => <tr key={stage.id}><th scope="row">{stage.title}</th><td>{["Permitted follower/event/sample capture", "Eligible checkout and product-fit help", "Useful visual/creator content", "Tracking, delivery, first-use guidance", "Private service, returns, repeat value"][i]}</td><td>{["Qualified guides/webinars/demo requests", "Account pricing, reorders, rep-led quotes/approvals", "Expert content, case review, peer learning", "Authorised roles, setup, training, named owner", "Support portal/account manager, renewals and usage review"][i]}</td></tr>)}</tbody></table></div>}
          <LessonFieldGuide guide={guide} />
          <TrainingPracticeCheck key={lesson.id} lesson={lesson} record={progress.lessons[lesson.id]} blocked={blocked} change={editRecord} reflectionId="modern-reflection" labId="modern-workshop" />
          <div className="training-lesson-pagination"><button disabled={index === 0} onClick={() => choose(modernLessons[index - 1].id)}>Previous lesson</button><button disabled={index === modernLessons.length - 1} onClick={() => choose(modernLessons[index + 1].id)}>Next lesson <ArrowUpRight size={16} /></button></div>
        </article></div>
      <Workshop key={`${reset}-${lesson.module}`} id={lesson.module} progress={progress} store={store} blocked={blocked} />
      <MetricLab key={reset} value={progress.metrics} blocked={blocked} save={metrics => store.update(p => ({ ...p, metrics }))} />
      <EvidenceLibrary caseSearch={caseSearch} setCaseSearch={setCaseSearch} /><FinalAssessment key={`final-${reset}`} progress={progress} store={store} blocked={blocked} /><Glossary />
      {completion.complete && <section className="training-completion" aria-label="Modern sales course completion"><CheckCircle2 size={32} /><h2>Your lead-to-support practice path is complete.</h2><p>All 19 lesson checks, seven workshops, and the final assessment are complete on this device. Download your brief, verify sources/current eligibility, and use the 90-day plan for a bounded test. This is self-reviewed learning, not accreditation, independently assessed competence, or guaranteed sales.</p></section>}
      <section className="training-provenance"><h2>Source and operating boundaries</h2><p>Adapted from the supplied Modern Sales Channels: Team Training Guide, dated {modernCourse.sourceDate}. The ~360-minute schedule combines lesson and workshop estimates, not tracked attendance. All thirteen channel playbooks, seven modules, the eight-question final check, case cautions, rollout, roles, and core glossary are covered with original instruction and practice.</p><p>Source figures are not independently reverified. Permission, identity, platform eligibility, human escalation, source gaps, and attribution limits are explicit rather than assumed. Third-party names identify educational examples; no partnership, integration, affiliate monetisation, or logo permission is implied.</p><Link className="training-text-link" href="/training">Return to Business Foundations <ArrowUpRight size={16} /></Link></section>
    </main><footer className="food-footer"><Link className="food-brand" href="/"><SocialDeskLogo /></Link><p>One promise. A connected team.</p><div><Link href="/training">Foundations</Link><a href="#modern-workshop">Workshop</a><a href="#modern-final">Final check</a></div><small>Device-local self-study · Fictional practice · No accreditation</small></footer>
  </div>;
}
