import { describe, expect, it } from "vitest";
import {
  courseSources, finalQuestions, lifecycleStages, marketEvidence, modernCourse,
  modernLessons, modernModules, modernWorkshops, salesCases, salesChannels, salesGlossary
} from "../src/lib/modern-sales-course";
import {
  createModernStore, initialModernMetrics, modernBrief, modernCompletion, modernLessonComplete,
  modernMetricAnalysis, modernMetricSchema, modernProgressSchema, newModernProgress, parseMetricDraft, workshopProblems
} from "../src/lib/modern-sales-training";
import { gradeQuestions, newTrainingProgress, trainingStorageKey } from "../src/lib/business-training";
import { createTrainingStore } from "../src/lib/training-store";
import { completedModernProgress } from "./modern-sales-fixture";
import { modernLessonGuides } from "../src/lib/modern-sales-guides";

class MemoryStorage {
  values = new Map<string, string>();
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) { this.values.set(key, value); }
  removeItem(key: string) { this.values.delete(key); }
}

describe("six-hour modern sales curriculum", () => {
  it("provides a substantive original guide for every lesson with no orphaned or duplicate scenarios", () => {
    expect(Object.keys(modernLessonGuides).sort()).toEqual(modernLessons.map(lesson => lesson.id).sort());
    expect(new Set(Object.values(modernLessonGuides).map(guide => guide.example.title)).size).toBe(19);
    let totalWords = 0;
    for (const lesson of modernLessons) {
      const guide = modernLessonGuides[lesson.id];
      expect(guide.example.decisions).toHaveLength(3);
      expect(guide.runbook).toHaveLength(5);
      expect(guide.failures).toHaveLength(3);
      const text = [
        guide.example.situation, ...guide.example.decisions.map(decision => decision.copy), guide.example.debrief,
        ...guide.runbook.map(step => step.copy), ...guide.failures.flatMap(failure => [failure.diagnosis, failure.response]),
        guide.application.consumer, guide.application.business
      ].join(" ");
      const words = text.match(/\b[\w]+(?:[-'][\w]+)*\b/g)?.length ?? 0;
      expect(words, `${lesson.id} needs a substantive worked guide`).toBeGreaterThanOrEqual(300);
      totalWords += words;
      for (const step of guide.runbook) expect(step.copy.length).toBeGreaterThan(100);
      expect(guide.jobAid.length).toBeGreaterThan(100);
      expect(guide.application.consumer.length).toBeGreaterThan(100);
      expect(guide.application.business.length).toBeGreaterThan(100);
    }
    expect(totalWords).toBeGreaterThanOrEqual(7000);
    expect(modernLessonGuides.retail.example.decisions[0].copy).toContain("$20 minus $12 minus $3 leaves $5");
  });
  it("covers seven modules, nineteen lessons, thirteen complete playbooks, and exactly 360 estimated minutes", () => {
    expect(modernModules).toHaveLength(7);
    expect(modernLessons).toHaveLength(19);
    expect(salesChannels.map(channel => channel.id)).toEqual([
      "youtube", "instagram", "tiktok", "twitch", "live", "discord", "membership",
      "inapp", "multistream", "creators", "messaging", "marketplace", "retail"
    ]);
    expect(modernWorkshops).toHaveLength(7);
    expect(modernLessons.reduce((sum, lesson) => sum + lesson.minutes, 0) +
      modernWorkshops.reduce((sum, workshop) => sum + workshop.minutes, 0)).toBe(modernCourse.minutes);
    expect(modernCourse.minutes).toBe(360);
    expect(new Set(modernLessons.map(lesson => lesson.id)).size).toBe(19);
    for (const channel of salesChannels) {
      expect(channel.stages).toHaveLength(5);
      expect(channel.stages.every(stage => stage.length > 20)).toBe(true);
      expect(modernLessons.find(lesson => lesson.channel === channel.id)).toBeDefined();
    }
    for (const lesson of modernLessons) {
      expect(modernModules.some(module => module.id === lesson.module)).toBe(true);
      expect(lesson.outcomes).toHaveLength(3);
      expect(lesson.concepts).toHaveLength(3);
      expect(lesson.concepts.every(concept => concept.copy.length > 100)).toBe(true);
      expect(lesson.practice.length).toBeGreaterThan(100);
      expect(lesson.rubric).toHaveLength(3);
      expect(lesson.quiz).toHaveLength(3);
    }
  });
  it("provides 65 explained checks and complete, resolvable evidence boundaries", () => {
    const questions = [...modernLessons.flatMap(lesson => lesson.quiz), ...finalQuestions];
    expect(questions).toHaveLength(65);
    for (const question of questions) {
      expect(question.options).toHaveLength(3);
      expect(question.answer).toBeGreaterThanOrEqual(0);
      expect(question.answer).toBeLessThan(3);
      expect(question.explanation.length).toBeGreaterThan(30);
    }
    expect(courseSources).toHaveLength(14);
    expect(new Set(courseSources.map(source => source.id)).size).toBe(14);
    for (const source of courseSources) expect(new URL(source.url).protocol).toBe("https:");
    for (const row of marketEvidence) {
      expect(row.limit.length).toBeGreaterThan(40);
      if (row.source !== null) expect(courseSources.some(source => source.id === row.source)).toBe(true);
    }
    expect(marketEvidence.some(row => row.source === null)).toBe(true);
    expect(salesCases.some(item => item.kind === "Evidence gap" && item.sources.length === 0)).toBe(true);
    for (const item of salesCases) for (const id of item.sources) expect(courseSources.some(source => source.id === id)).toBe(true);
    for (const channel of salesChannels) for (const id of channel.caseIds) expect(salesCases.some(item => item.id === id)).toBe(true);
    expect(salesGlossary).toHaveLength(12);
  });
  it("rejects empty, incomplete-shaped, and invalid assessment answers", () => {
    expect(() => gradeQuestions([], [])).toThrow();
    expect(() => gradeQuestions(finalQuestions, [0])).toThrow();
    expect(() => gradeQuestions(finalQuestions, Array(8).fill(3))).toThrow();
    expect(gradeQuestions(finalQuestions, Array(8).fill(null))).toMatchObject({ answered: 0, passed: false });
  });
});

describe("modern sales progress and workshops", () => {
  it("accepts legitimate drafts and rejects unsupported, unknown, missing, and inconsistent state", () => {
    const progress = newModernProgress();
    expect(modernProgressSchema.parse(progress)).toEqual(progress);
    for (const invalid of [
      { ...progress, version: 2 }, { ...progress, course: "other" }, { ...progress, extra: true },
      { ...progress, lessons: {} }, { ...progress, workshops: {} }, { ...progress, channelPlans: {} },
      { ...progress, lastLesson: "unknown" }, { ...progress, selectedChannels: ["youtube", "youtube"] },
      { ...progress, selectedChannels: ["unknown"] }, { ...progress, selectedChannels: salesChannels.slice(0, 4).map(channel => channel.id) },
      { ...progress, final: { answers: progress.final.answers, submitted: true } },
      { ...progress, lessons: { ...progress.lessons, model: { ...progress.lessons.model, reviewed: true } } },
      { ...progress, workshops: { ...progress.workshops, model: { values: {}, reviewed: false } } },
      { ...progress, workshops: { ...progress.workshops, model: { values: { ...progress.workshops.model.values, extra: "unknown" }, reviewed: false } } }
    ]) expect(modernProgressSchema.safeParse(invalid).success).toBe(false);
    expect(modernProgressSchema.safeParse({ ...progress, journey: progress.journey.slice(0, 2) }).success).toBe(false);
    expect(modernProgressSchema.safeParse({ ...progress, journey: Array(9).fill(progress.journey[0]) }).success).toBe(false);
  });
  it("requires two or three full five-stage plans before channel workshop self-review", () => {
    const progress = completedModernProgress();
    expect(workshopProblems(progress, "channels")).toEqual([]);
    progress.selectedChannels = ["youtube"];
    expect(workshopProblems(progress, "channels")).toContain("Select two or three primary channels.");
    expect(modernProgressSchema.safeParse(progress).success).toBe(false);
    progress.selectedChannels = ["youtube", "instagram"];
    for (const field of ["action", "tool", "context"] as const) {
      const saved = progress.channelPlans.youtube.support[field];
      progress.channelPlans.youtube.support[field] = "";
      expect(workshopProblems(progress, "channels").some(problem => problem.includes("Post-sales support"))).toBe(true);
      progress.channelPlans.youtube.support[field] = saved;
    }
    progress.workshops.channels.reviewed = false;
    progress.selectedChannels = [];
    expect(modernProgressSchema.parse(progress).channelPlans.youtube.support.action).toContain("Fictional practice");
  });
  it("requires three distinct channels and does not let service or opt-out scope authorize promotion", () => {
    const progress = completedModernProgress();
    expect(workshopProblems(progress, "journey")).toEqual([]);
    progress.journey[2].channel = "instagram";
    expect(workshopProblems(progress, "journey")).toContain("Use three distinct channels in the journey.");
    progress.journey[2].channel = "messaging";
    for (const permission of ["unknown", "service-only", "opted-out"] as const) {
      progress.journey[0].permission = permission;
      expect(workshopProblems(progress, "journey").some(problem => problem.includes("Marketing touches require"))).toBe(true);
      expect(modernProgressSchema.safeParse(progress).success).toBe(false);
    }
    progress.journey[0].stage = "support";
    progress.journey[0].permission = "service-only";
    expect(workshopProblems(progress, "journey")).toEqual([]);
    progress.journey[0].context = "too short";
    expect(modernProgressSchema.safeParse(progress).success).toBe(false);
  });
  it("requires every lesson and workshop plus a submitted final score of at least seven", () => {
    const progress = completedModernProgress();
    expect(modernProgressSchema.parse(progress)).toEqual(progress);
    expect(modernCompletion(progress)).toEqual({ lessons: 19, workshops: 7, finalCorrect: 8, finalPassed: true, complete: true });
    progress.final.answers[0] = (finalQuestions[0].answer + 1) % 3;
    expect(modernCompletion(progress)).toMatchObject({ finalCorrect: 7, finalPassed: true, complete: true });
    progress.final.answers[1] = (finalQuestions[1].answer + 1) % 3;
    expect(modernCompletion(progress)).toMatchObject({ finalCorrect: 6, finalPassed: false, complete: false });
    progress.final.answers = finalQuestions.map(question => question.answer);
    progress.final.submitted = false;
    expect(modernCompletion(progress).complete).toBe(false);
    progress.final.submitted = true;
    progress.workshops.model.reviewed = false;
    expect(modernCompletion(progress).complete).toBe(false);
    progress.workshops.model.reviewed = true;
    progress.lessons.youtube.reviewed = false;
    expect(modernLessonComplete("youtube", progress.lessons.youtube)).toBe(false);
    expect(modernCompletion(progress).complete).toBe(false);
    expect(() => modernLessonComplete("unknown", progress.lessons.model)).toThrow();
  });
});

describe("fictional metrics and operating brief", () => {
  it("calculates all eleven outputs exactly from matching fictional cohorts", () => {
    expect(modernMetricAnalysis(initialModernMetrics).map(metric => metric.value)).toEqual([2.5, 10, 20, 40, 4, 92, 60, 8, 25, 30, 120]);
    expect(initialModernMetrics.tickets - initialModernMetrics.responded).toBe(2);
    expect(initialModernMetrics.tickets - initialModernMetrics.resolved).toBe(4);
  });
  it("does not turn a zero denominator into zero performance", () => {
    const empty = Object.fromEntries(Object.keys(initialModernMetrics).map(key => [key, 0]));
    expect(modernMetricAnalysis(modernMetricSchema.parse(empty)).every(metric => metric.value === null)).toBe(true);
    expect(modernMetricAnalysis({ ...initialModernMetrics, adSpend: 0 }).find(metric => metric.id === "roas")?.value).toBeNull();
  });
  it("rejects invalid counts, mismatched numerator ranges, and unsupported observation totals", () => {
    for (const invalid of [-1, 0.5, NaN, Infinity, 1000001])
      expect(modernMetricSchema.safeParse({ ...initialModernMetrics, visitors: invalid }).success).toBe(false);
    for (const change of [
      { leads: 1001 }, { leadBuyers: 101 }, { returns: 26 }, { onTime: 26 },
      { onboarded: 21 }, { repeatBuyers: 21 }, { responded: 11 }, { resolved: 9 },
      { orders: 0, leadBuyers: 0, returns: 0, delivered: 0, onTime: 0 },
      { responded: 0, resolved: 0 }, { resolved: 0 }
    ]) expect(modernMetricSchema.safeParse({ ...initialModernMetrics, ...change }).success).toBe(false);
  });
  it("parses cents exactly and rejects blank, fractional-count, exponent, and oversized input", () => {
    const draft = Object.fromEntries(Object.entries(initialModernMetrics).map(([key, value]) =>
      [key, String(key === "revenue" || key === "adSpend" ? value / 100 : value)]));
    expect(parseMetricDraft(draft)).toEqual(initialModernMetrics);
    expect(parseMetricDraft({ ...draft, revenue: "0.29" }).revenue).toBe(29);
    for (const value of ["", "1e3", "-1", "0.5", "1000001"])
      expect(() => parseMetricDraft({ ...draft, visitors: value })).toThrow();
    expect(() => parseMetricDraft({ ...draft, adSpend: "1.001" })).toThrow();
  });
  it("exports all maps, workshop fields, journey, metrics, and honest completion/source status", () => {
    const progress = completedModernProgress();
    const brief = modernBrief(progress);
    expect(brief).toContain("Self-study completed.");
    expect(brief).toContain(`## ${salesChannels[0].name}: lifecycle plan`);
    for (const stage of lifecycleStages) expect(brief).toContain(`### ${stage.title}`);
    for (const workshop of modernWorkshops) for (const field of workshop.fields) expect(brief).toContain(field.label);
    expect(brief).toContain("DEMO-CUSTOMER-001");
    expect(brief).toContain("marketing-permitted");
    expect(brief).toContain("4.00 x");
    expect(brief).toContain("not independently reverified");
    expect(modernBrief(newModernProgress())).toContain("Draft work; requirements remain incomplete.");
  });
});

describe("isolated modern and foundations device stores", () => {
  it("restores each key independently and resets only its own course", () => {
    const storage = new MemoryStorage();
    storage.setItem(trainingStorageKey, JSON.stringify(newTrainingProgress()));
    const foundations = createTrainingStore(storage);
    const modern = createModernStore(storage);
    const stopFoundations = foundations.subscribe(() => {});
    const stopModern = modern.subscribe(() => {});
    modern.update(progress => ({ ...progress, lastLesson: "tiktok" }));
    const restored = createModernStore(storage);
    const stopRestored = restored.subscribe(() => {});
    expect(restored.getSnapshot().progress.lastLesson).toBe("tiktok");
    expect(foundations.getSnapshot().progress.course).toBe("business-foundations-v1");
    modern.reset();
    expect(storage.getItem(modernCourse.storageKey)).toBeNull();
    expect(storage.getItem(trainingStorageKey)).not.toBeNull();
    stopFoundations(); stopModern(); stopRestored();
  });
  it("preserves unsupported data and exports the exact raw backup", () => {
    const storage = new MemoryStorage();
    const raw = JSON.stringify({ ...newModernProgress(), version: 2 });
    storage.setItem(modernCourse.storageKey, raw);
    const store = createModernStore(storage);
    const stop = store.subscribe(() => {});
    expect(store.getSnapshot().status).toBe("invalid");
    expect(store.update(progress => ({ ...progress, lastLesson: "youtube" }))).toBe(false);
    expect(storage.getItem(modernCourse.storageKey)).toBe(raw);
    expect(store.exportData()).toBe(raw);
    stop();
  });
  it("keeps quota-failed memory work downloadable without falsely reporting saved status", () => {
    const storage = new MemoryStorage();
    storage.setItem = () => { throw new Error("Quota exhausted"); };
    const store = createModernStore(storage);
    const stop = store.subscribe(() => {});
    expect(store.update(progress => ({ ...progress, lastLesson: "retail" }))).toBe(true);
    expect(store.getSnapshot().status).toBe("unsaved");
    expect(JSON.parse(store.exportData()).lastLesson).toBe("retail");
    stop();
  });
});
