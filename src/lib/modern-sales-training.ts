import { z } from "zod";
import { lessonRecordSchema, gradeQuestions, decimalUnits, type TrainingRecord } from "./business-training";
import { createDeviceTrainingStore, type DeviceStorage } from "./device-training-store";
import { modernCourse, modernLessons, modernWorkshops, salesChannels, lifecycleStages, teamRoles, finalQuestions } from "./modern-sales-course";

const count = z.number().int().min(0).max(1000000);
const money = z.number().int().min(0).max(1000000000);
export const modernMetricSchema = z.object({
  visitors: count, leads: count, leadBuyers: count, orders: count, revenue: money, adSpend: money,
  returns: count, delivered: count, onTime: count, onboardingEligible: count, onboarded: count,
  repeatEligible: count, repeatBuyers: count, tickets: count, responded: count,
  responseMinutes: count, resolved: count, resolutionMinutes: count
}).strict().superRefine((v, context) => {
  for (const [numerator, denominator] of [
    ["leads", "visitors"], ["leadBuyers", "leads"], ["leadBuyers", "orders"], ["returns", "orders"],
    ["delivered", "orders"], ["onTime", "delivered"], ["onboarded", "onboardingEligible"],
    ["repeatBuyers", "repeatEligible"], ["responded", "tickets"], ["resolved", "responded"]
  ] as const) if (v[numerator] > v[denominator]) context.addIssue({ code: "custom", path: [numerator], message: `${numerator} cannot exceed ${denominator} in this example.` });
  for (const [total, observations] of [["revenue", "orders"], ["responseMinutes", "responded"], ["resolutionMinutes", "resolved"]] as const)
    if (v[observations] === 0 && v[total] > 0) context.addIssue({ code: "custom", path: [total], message: `${total} requires at least one ${observations} observation.` });
});
export type ModernMetrics = z.infer<typeof modernMetricSchema>;
export function modernMetricAnalysis(input: ModernMetrics) {
  const v = modernMetricSchema.parse(input);
  const ratio = (n: number, d: number, scale = 1) => d === 0 ? null : n / d * scale;
  return [
    { id: "cpl", label: "Paid cost per captured lead", value: ratio(v.adSpend / 100, v.leads), unit: "USD" },
    { id: "capture", label: "Permitted lead capture", value: ratio(v.leads, v.visitors, 100), unit: "%" },
    { id: "first", label: "Lead-to-first-purchase", value: ratio(v.leadBuyers, v.leads, 100), unit: "%" },
    { id: "aov", label: "Gross average order value", value: ratio(v.revenue / 100, v.orders), unit: "USD" },
    { id: "roas", label: "Attributed ROAS (not profit)", value: ratio(v.revenue, v.adSpend), unit: "x" },
    { id: "delivery", label: "On-time delivered orders", value: ratio(v.onTime, v.delivered, 100), unit: "%" },
    { id: "onboarding", label: "First-use completion", value: ratio(v.onboarded, v.onboardingEligible, 100), unit: "%" },
    { id: "returns", label: "Returned original orders", value: ratio(v.returns, v.orders, 100), unit: "%" },
    { id: "repeat", label: "Repeat buyers in eligible cohort", value: ratio(v.repeatBuyers, v.repeatEligible, 100), unit: "%" },
    { id: "response", label: "Mean first response (responded only)", value: ratio(v.responseMinutes, v.responded), unit: "minutes" },
    { id: "resolution", label: "Mean resolution (resolved only)", value: ratio(v.resolutionMinutes, v.resolved), unit: "minutes" }
  ];
}
export const initialModernMetrics: ModernMetrics = { visitors: 1000, leads: 100, leadBuyers: 20, orders: 25, revenue: 100000, adSpend: 25000,
  returns: 2, delivered: 25, onTime: 23, onboardingEligible: 20, onboarded: 12, repeatEligible: 20, repeatBuyers: 5,
  tickets: 10, responded: 8, responseMinutes: 240, resolved: 6, resolutionMinutes: 720 };
const knownChannel = z.string().refine(id => salesChannels.some(channel => channel.id === id), "Unknown sales channel.");
const knownLesson = z.string().refine(id => modernLessons.some(lesson => lesson.id === id), "Unknown modern-sales lesson.");
const knownWorkshop = z.string().refine(id => modernWorkshops.some(workshop => workshop.id === id), "Unknown modern-sales workshop.");
const stagePlanSchema = z.object({ action: z.string().max(1000), owner: z.enum(teamRoles), tool: z.string().max(120), context: z.string().max(1000) }).strict();
const lifecyclePlanSchema = z.object({ leads: stagePlanSchema, sales: stagePlanSchema, marketing: stagePlanSchema, implementation: stagePlanSchema, support: stagePlanSchema }).strict();
export type StagePlan = z.infer<typeof stagePlanSchema>;
export type ChannelPlan = z.infer<typeof lifecyclePlanSchema>;
const journeyTouchSchema = z.object({
  channel: knownChannel.nullable(), stage: z.enum(["leads", "sales", "marketing", "implementation", "support"]),
  owner: z.enum(teamRoles), trigger: z.string().max(600), context: z.string().max(1500),
  permission: z.enum(["unknown", "service-only", "marketing-permitted", "opted-out"]), fallback: z.string().max(600)
}).strict();
export type JourneyTouch = z.infer<typeof journeyTouchSchema>;
const workshopSchema = z.object({ values: z.record(z.string(), z.string().max(4000)), reviewed: z.boolean() }).strict();
const modernBaseSchema = z.object({
  version: z.literal(1), course: z.literal("modern-sales-v1"), lastLesson: knownLesson,
  lessons: z.record(knownLesson, lessonRecordSchema),
  workshops: z.record(knownWorkshop, workshopSchema),
  selectedChannels: z.array(knownChannel).max(3).refine(ids => new Set(ids).size === ids.length, "Choose distinct channels."),
  channelPlans: z.record(knownChannel, lifecyclePlanSchema),
  journey: z.array(journeyTouchSchema).min(3).max(8), metrics: modernMetricSchema,
  final: z.object({ answers: z.array(z.number().int().min(0).max(2).nullable()).length(8), submitted: z.boolean() }).strict()
}).strict();
export type ModernProgress = z.infer<typeof modernBaseSchema>;
export const modernProgressSchema = modernBaseSchema.superRefine((progress, context) => {
  for (const lesson of modernLessons) if (!progress.lessons[lesson.id]) context.addIssue({ code: "custom", message: `Missing lesson ${lesson.id}.` });
  for (const channel of salesChannels) if (!progress.channelPlans[channel.id]) context.addIssue({ code: "custom", message: `Missing channel plan ${channel.id}.` });
  for (const workshop of modernWorkshops) {
    const record = progress.workshops[workshop.id];
    if (!record) { context.addIssue({ code: "custom", message: `Missing workshop ${workshop.id}.` }); continue; }
    for (const field of workshop.fields) if (!(field.id in record.values)) context.addIssue({ code: "custom", message: `Missing workshop field ${workshop.id}/${field.id}.` });
    for (const id of Object.keys(record.values)) if (!workshop.fields.some(field => field.id === id)) context.addIssue({ code: "custom", message: `Unknown workshop field ${workshop.id}/${id}.` });
    if (record.reviewed) for (const problem of workshopProblems(progress, workshop.id)) context.addIssue({ code: "custom", message: problem });
  }
  if (progress.final.submitted && progress.final.answers.some(answer => answer === null))
    context.addIssue({ code: "custom", message: "Answer all eight final questions before submitting." });
});
export function newModernProgress(): ModernProgress {
  const blankStage = (): StagePlan => ({ action: "", owner: "Channel owner", tool: "", context: "" });
  return {
    version: 1, course: "modern-sales-v1", lastLesson: "model",
    lessons: modernLessons.reduce<Record<string, TrainingRecord>>((all, lesson) => {
      all[lesson.id] = { reflection: "", reviewed: false, answers: [null, null, null], submitted: false }; return all;
    }, {}),
    workshops: modernWorkshops.reduce<ModernProgress["workshops"]>((all, workshop) => {
      all[workshop.id] = { reviewed: false, values: Object.fromEntries(workshop.fields.map(field => [field.id, ""])) }; return all;
    }, {}),
    selectedChannels: [], channelPlans: salesChannels.reduce<Record<string, ChannelPlan>>((all, channel) => {
      all[channel.id] = { leads: blankStage(), sales: { ...blankStage(), owner: "Lead and sales owner" }, marketing: blankStage(),
        implementation: { ...blankStage(), owner: "Fulfilment and onboarding owner" }, support: { ...blankStage(), owner: "Support and community lead" } };
      return all;
    }, {}),
    journey: Array.from({ length: 3 }, () => ({ channel: null, stage: "leads", owner: "Channel owner", trigger: "", context: "", permission: "unknown", fallback: "" })),
    metrics: { ...initialModernMetrics }, final: { answers: Array.from({ length: 8 }, () => null), submitted: false }
  };
}
export function workshopProblems(progress: Pick<ModernProgress, "workshops" | "selectedChannels" | "channelPlans" | "journey">, id: string) {
  const definition = modernWorkshops.find(workshop => workshop.id === id);
  if (!definition) throw new Error("Unknown workshop.");
  const record = progress.workshops[id];
  if (!record) return [`Missing ${definition.title}.`];
  const problems = definition.fields.filter(field => (record.values[field.id] ?? "").trim().length < field.minimum).map(field => `${field.label}: write at least ${field.minimum} characters.`);
  if (id === "channels") {
    if (progress.selectedChannels.length < 2) problems.push("Select two or three primary channels.");
    for (const channelId of progress.selectedChannels) for (const stage of lifecycleStages) {
      const plan = progress.channelPlans[channelId]?.[stage.id];
      if (!plan || plan.action.trim().length < 40 || plan.tool.trim().length < 2 || plan.context.trim().length < 20)
        problems.push(`${salesChannels.find(channel => channel.id === channelId)?.name}: ${stage.title} needs action (40 characters), tool (2), and context (20).`);
    }
  }
  if (id === "journey") {
    if (new Set(progress.journey.map(touch => touch.channel).filter(channel => channel !== null)).size < 3) problems.push("Use three distinct channels in the journey.");
    for (const [index, touch] of progress.journey.entries())
      if (!touch.channel || touch.trigger.trim().length < 20 || touch.context.trim().length < 40 || touch.fallback.trim().length < 20 || touch.permission === "unknown")
        problems.push(`Touch ${index + 1}: choose a channel and permission scope; add trigger (20 characters), context (40), and fallback (20).`);
    if (progress.journey.some(touch => touch.stage === "marketing" && touch.permission !== "marketing-permitted"))
      problems.push("Marketing touches require explicitly scoped marketing permission; service-only and opted-out scopes do not authorise promotion.");
  }
  return problems;
}
export function modernLessonComplete(id: string, record: TrainingRecord) {
  const lesson = modernLessons.find(item => item.id === id);
  if (!lesson) throw new Error("Unknown modern-sales lesson.");
  lessonRecordSchema.parse(record);
  return record.reviewed && record.reflection.trim().length >= 40 && record.submitted && gradeQuestions(lesson.quiz, record.answers).passed;
}
export function modernCompletion(progress: ModernProgress) {
  const lessons = modernLessons.filter(lesson => modernLessonComplete(lesson.id, progress.lessons[lesson.id])).length;
  const workshops = modernWorkshops.filter(workshop => progress.workshops[workshop.id].reviewed && workshopProblems(progress, workshop.id).length === 0).length;
  const grade = gradeQuestions(finalQuestions, progress.final.answers);
  const finalPassed = progress.final.submitted && grade.correct >= 7;
  return { lessons, workshops, finalCorrect: grade.correct, finalPassed, complete: lessons === modernLessons.length && workshops === modernWorkshops.length && finalPassed };
}
export function createModernStore(storage?: DeviceStorage | null) {
  return createDeviceTrainingStore({ key: modernCourse.storageKey, schema: modernProgressSchema, initial: newModernProgress }, storage);
}
export function modernBrief(progress: ModernProgress) {
  const valid = modernProgressSchema.parse(progress);
  const lines = [
    "---", "title: Modern Sales Channels Practice Brief", "description: Device-local fictional 90-day operating plan and workshop notes.", "---", "",
    "## Self-study boundaries", "", "Fictional practice only. No accreditation, independently assessed competence, live integration, or verified market claim.", "",
    "## Primary channel shortlist", "", ...valid.selectedChannels.map(id => `* ${salesChannels.find(channel => channel.id === id)?.name}`), ""
  ];
  const completion = modernCompletion(valid);
  lines.push(`Self-study checks: ${completion.lessons}/19 lessons; ${completion.workshops}/7 workshops; final ${completion.finalCorrect}/8. ${completion.complete ? "Self-study completed." : "Draft work; requirements remain incomplete."}`, "");
  for (const id of valid.selectedChannels) {
    lines.push(`## ${salesChannels.find(channel => channel.id === id)?.name}: lifecycle plan`, "");
    for (const stage of lifecycleStages) {
      const plan = valid.channelPlans[id][stage.id];
      lines.push(`### ${stage.title}`, "", `Role: ${plan.owner}; planned tool: ${plan.tool || "(not supplied)"}`, "", plan.action || "(No action)", "", `Minimum context: ${plan.context || "(not supplied)"}`, "");
    }
  }
  for (const workshop of modernWorkshops) {
    lines.push(`## ${workshop.title}`, "");
    for (const field of workshop.fields) lines.push(`### ${field.label}`, "", valid.workshops[workshop.id].values[field.id] || "(Not completed)", "");
  }
  lines.push("## Journey handoffs", "", "Synthetic reference: DEMO-CUSTOMER-001", "");
  valid.journey.forEach((touch, index) => lines.push(`### Touch ${index + 1}`, "", `Channel: ${touch.channel ?? "(not selected)"}; stage: ${touch.stage}; role: ${touch.owner}; permission: ${touch.permission}`, "", touch.trigger || "(No trigger)", "", touch.context || "(No context)", "", touch.fallback || "(No fallback)", ""));
  lines.push("## Fictional metric worksheet", "", "Use matching paid-campaign and labelled service/retention cohorts. ROAS is not profit; zero denominators are unavailable.", "");
  for (const metric of modernMetricAnalysis(valid.metrics)) lines.push(`* ${metric.label}: ${metric.value === null ? "Not measurable: zero denominator" : `${metric.value.toFixed(2)} ${metric.unit}`}`);
  lines.push("", "## Source status", "", "Adapted from the supplied guide dated 1 November 2026. Market and case figures are source-provided, not independently reverified. Check primary definitions, evidence, current eligibility, and consent rules before external use.");
  return lines.join("\n");
}
export function parseMetricDraft(values: Record<string, string>) {
  return modernMetricSchema.parse(Object.fromEntries(Object.keys(initialModernMetrics).map(key => {
    const value = values[key];
    if (typeof value !== "string" || !/^\d+(?:\.\d{1,2})?$/.test(value.trim())) throw new Error(`${key}: enter a non-negative number, not a blank value.`);
    return [key, key === "revenue" || key === "adSpend" ? decimalUnits(value) : Number(value)];
  })));
}
