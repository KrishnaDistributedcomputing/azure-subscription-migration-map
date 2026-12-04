import { describe, expect, it } from "vitest";
import { platformPlaybooks, playbookCategories } from "../src/lib/platform-playbooks";
import {
  trainingLessons, trainingPlatforms, trainingProgressSchema, trainingStorageKey, newTrainingProgress,
  gradeTrainingQuiz, lessonComplete, stockAnalysis, costAnalysis, costExamples, compareSuppliedPlans, decimalUnits
} from "../src/lib/business-training";
import { createTrainingStore } from "../src/lib/training-store";

class MemoryStorage {
  values = new Map<string, string>();
  getItem(key: string) { return this.values.get(key) ?? null; }
  setItem(key: string, value: string) { this.values.set(key, value); }
  removeItem(key: string) { this.values.delete(key); }
}
describe("practical business training", () => {
  it("covers four operations lessons, ten models, a final project, and all 28 platforms", () => {
    expect(trainingLessons).toHaveLength(15);
    expect(trainingLessons.filter(lesson => lesson.track === "Operations")).toHaveLength(4);
    const modelLessons = trainingLessons.filter(lesson => lesson.goal);
    expect(modelLessons.map(lesson => lesson.goal).sort()).toEqual(Object.keys(playbookCategories).sort());
    const covered = new Set(modelLessons.flatMap(lesson => lesson.goal ? trainingPlatforms(lesson.goal).map(platform => platform.id) : []));
    expect([...covered].sort()).toEqual(platformPlaybooks.map(platform => platform.id).sort());
    expect(new Set(trainingLessons.map(lesson => lesson.id)).size).toBe(15);
    expect(trainingLessons.at(-1)?.track).toBe("Final project");
  });
  it("provides original explanation, specific practice, a rubric, and three explained checks per lesson", () => {
    for (const lesson of trainingLessons) {
      expect(lesson.outcomes).toHaveLength(3);
      expect(lesson.concepts).toHaveLength(3);
      expect(lesson.concepts.every(concept => concept.copy.length > 150)).toBe(true);
      expect(lesson.example.length).toBeGreaterThan(80);
      expect(lesson.practice.length).toBeGreaterThan(100);
      expect(lesson.rubric).toHaveLength(3);
      expect(lesson.quiz).toHaveLength(3);
      for (const question of lesson.quiz) {
        expect(question.options).toHaveLength(3);
        expect(question.answer).toBeGreaterThanOrEqual(0);
        expect(question.answer).toBeLessThan(3);
        expect(question.explanation.length).toBeGreaterThan(30);
      }
    }
  });
  it("requires a reviewed substantive-length practice answer and all three submitted correct answers", () => {
    const progress = newTrainingProgress();
    for (const lesson of trainingLessons) {
      const answers = lesson.quiz.map(question => question.answer);
      expect(gradeTrainingQuiz(lesson.id, answers)).toEqual({ correct: 3, answered: 3, total: 3, passed: true });
      const record = { reflection: "Fictional exercise: compare stock, capacity, costs, and a weekly review.", reviewed: true, answers, submitted: true };
      expect(lessonComplete(lesson.id, record)).toBe(true);
      expect(lessonComplete(lesson.id, { ...record, reviewed: false })).toBe(false);
      expect(lessonComplete(lesson.id, { ...record, submitted: false })).toBe(false);
      expect(lessonComplete(lesson.id, { ...record, answers: [(answers[0] + 1) % 3, answers[1], answers[2]] })).toBe(false);
      expect(lessonComplete(lesson.id, progress.lessons[lesson.id])).toBe(false);
    }
    expect(() => gradeTrainingQuiz("unknown", [0, 1, 2])).toThrow();
    expect(() => gradeTrainingQuiz("demand", [0, 1])).toThrow();
    expect(() => gradeTrainingQuiz("demand", [0, 1, 3])).toThrow();
  });
  it("keeps partial work legitimate but rejects inconsistent, unknown, and oversized saved states", () => {
    const progress = newTrainingProgress();
    expect(trainingProgressSchema.parse(progress)).toEqual(progress);
    expect(trainingProgressSchema.safeParse({ ...progress, version: 2 }).success).toBe(false);
    expect(trainingProgressSchema.safeParse({ ...progress, extra: true }).success).toBe(false);
    expect(trainingProgressSchema.safeParse({ ...progress, lessons: {} }).success).toBe(false);
    expect(trainingProgressSchema.safeParse({ ...progress, lessons: { ...progress.lessons, unknown: progress.lessons.demand } }).success).toBe(false);
    for (const record of [
      { ...progress.lessons.demand, reviewed: true },
      { ...progress.lessons.demand, submitted: true },
      { ...progress.lessons.demand, reflection: "x".repeat(4001) }
    ]) expect(trainingProgressSchema.safeParse({ ...progress, lessons: { ...progress.lessons, demand: record } }).success).toBe(false);
  });
  it("calculates stock movement, count discrepancies, continuity, and a review threshold exactly", () => {
    const result = stockAnalysis(newTrainingProgress().stock);
    expect(result.rows[0].expected).toBe(7);
    expect(result.rows[2].variance).toBe(-1);
    expect(result.rows[3].continuity).toBe(1);
    expect(result.demand).toBe(190);
    expect(result.threshold).toBe(65);
    expect(result.position).toBe(13);
    expect(result.review).toBe(true);
    const sheet = newTrainingProgress().stock;
    sheet.reserved = 100;
    expect(stockAnalysis(sheet).position).toBe(-75);
    sheet.rows[0].sales = 100;
    expect(() => stockAnalysis(sheet)).toThrow();
  });
  it("rejects missing days, fractional units, oversized counts, and negative available closing stock", () => {
    const sheet = newTrainingProgress().stock;
    expect(() => stockAnalysis({ ...sheet, rows: sheet.rows.slice(1) })).toThrow();
    for (const invalid of [-1, 0.5, 100001, NaN, Infinity]) {
      expect(() => stockAnalysis({ ...sheet, safety: invalid })).toThrow();
    }
  });
  it("reproduces dated direct and discovery examples with exact per-order cent rounding", () => {
    expect(costAnalysis(costExamples.download.input)).toMatchObject({ gross: 2900, platform: 340, processing: 114, remaining: 2446, contribution: 2446 });
    expect(costAnalysis(costExamples.discovery.input).remaining).toBe(2030);
  });
  it("separates acquired members from ordinary fees without inventing new earnings", () => {
    expect(costAnalysis(costExamples.community.input).contribution).toBe(268700);
    expect(costAnalysis(costExamples.acquired.input).contribution).toBe(181700);
    expect(costAnalysis(costExamples.community.input).contribution - costAnalysis(costExamples.acquired.input).contribution).toBe(87000);
    expect(costAnalysis({ ...costExamples.acquired.input, acquiredOrders: 50 }).acquisition).toBe(43500);
  });
  it("keeps refunds, nonreturned selected fees, costs, and losses visible", () => {
    const input = { ...costExamples.download.input, refunds: 1, unitCost: 200, promotion: 500, overhead: 300, otherFees: 20 };
    expect(costAnalysis(input)).toMatchObject({ refundAmount: 2900, delivery: 200, remaining: -474, contribution: -1474 });
    expect(costAnalysis({ ...costExamples.community.input, orders: 0 }).contribution).toBe(-9900);
    expect(costAnalysis({ ...costExamples.download.input, platformRate: 10000, processingRate: 10000 }).contribution).toBeLessThan(0);
  });
  it("rejects invalid economic ranges and preserves zero-valued legitimate assumptions", () => {
    for (const invalid of [-1, 0, 0.1, NaN, Infinity, 10000001]) expect(() => costAnalysis({ ...costExamples.download.input, price: invalid })).toThrow();
    expect(() => costAnalysis({ ...costExamples.download.input, refunds: 2 })).toThrow();
    expect(() => costAnalysis({ ...costExamples.download.input, acquiredOrders: 2 })).toThrow();
    expect(() => costAnalysis({ ...costExamples.download.input, processingRate: 10001 })).toThrow();
    expect(costAnalysis({ ...costExamples.download.input, orders: 0 }).contribution).toBe(0);
  });
  it("compares supplied plan assumptions with explicit crossover ties", () => {
    expect(compareSuppliedPlans(100000).map(plan => plan.cost)).toEqual([5000, 4900, 9900]);
    expect(compareSuppliedPlans(96600).map(plan => plan.cost)).toEqual([4830, 4832, 9900]);
    expect(compareSuppliedPlans(96700).map(plan => plan.cost)).toEqual([4835, 4834, 9900]);
    expect(compareSuppliedPlans(350000).map(plan => plan.cost)).toEqual([17500, 9900, 9900]);
    expect(compareSuppliedPlans(350100).at(-1)?.cost).toBe(9900);
    expect(() => compareSuppliedPlans(-1)).toThrow();
  });
  it("converts decimal amounts exactly and never silently treats a blank amount as zero", () => {
    expect(decimalUnits("29")).toBe(2900);
    expect(decimalUnits("2.9")).toBe(290);
    expect(decimalUnits("0.01")).toBe(1);
    expect(decimalUnits("966.67")).toBe(96667);
    for (const value of ["", " ", "-1", "1.001", "1e3", "1,000", "NaN", "Infinity"]) expect(() => decimalUnits(value)).toThrow();
  });
});
describe("device-only training storage", () => {
  it("restores reflections, quiz checks, and both worksheets without changing other keys", () => {
    const storage = new MemoryStorage();
    storage.setItem("socialdesk-preview-v1", "unrelated");
    const store = createTrainingStore(storage);
    let notifications = 0;
    const unsubscribe = store.subscribe(() => notifications++);
    store.update(progress => ({
      ...progress, lessons: { ...progress.lessons, demand: { reflection: "A fictional analysis of demand, lead times, and stock review.", reviewed: true, answers: [1, 2, 0], submitted: true } },
      stock: { ...progress.stock, safety: 20 }, costs: { ...progress.costs, price: 3500 }
    }));
    const resumed = createTrainingStore(storage);
    expect(resumed.getSnapshot().progress).toEqual(store.getSnapshot().progress);
    expect(resumed.getSnapshot().status).toBe("saved");
    expect(lessonComplete("demand", resumed.getSnapshot().progress.lessons.demand)).toBe(true);
    expect(storage.getItem("socialdesk-preview-v1")).toBe("unrelated");
    expect(notifications).toBe(1);
    expect(JSON.parse(resumed.exportData()).stock.safety).toBe(20);
    unsubscribe();
  });
  it("preserves unreadable raw data until an explicit scoped reset", () => {
    const storage = new MemoryStorage();
    const raw = "{not-valid-json";
    storage.setItem(trainingStorageKey, raw);
    storage.setItem("socialdesk-region-v1", "keep");
    const store = createTrainingStore(storage);
    expect(store.getSnapshot().status).toBe("invalid");
    expect(store.getSnapshot().error).toContain("not been overwritten");
    expect(store.update(progress => progress)).toBe(false);
    expect(store.exportData()).toBe(raw);
    expect(storage.getItem(trainingStorageKey)).toBe(raw);
    expect(store.reset()).toBe(true);
    expect(storage.getItem(trainingStorageKey)).toBeNull();
    expect(storage.getItem("socialdesk-region-v1")).toBe("keep");
    expect(store.getSnapshot().status).toBe("ready");
  });
  it("does not overwrite an unsupported progress version", () => {
    const storage = new MemoryStorage();
    const raw = JSON.stringify({ ...newTrainingProgress(), version: 2 });
    storage.setItem(trainingStorageKey, raw);
    expect(createTrainingStore(storage).getSnapshot().status).toBe("invalid");
    expect(storage.getItem(trainingStorageKey)).toBe(raw);
  });
  it("does not produce an empty success-shaped backup when stored data is inaccessible", () => {
    const storage = new MemoryStorage();
    storage.getItem = () => { throw new Error("Read denied"); };
    const store = createTrainingStore(storage);
    expect(store.getSnapshot().status).toBe("invalid");
    expect(() => store.exportData()).toThrow("backup is unavailable");
  });
  it("reports unavailable and quota-limited storage while allowing an explicit memory backup", () => {
    const missing = createTrainingStore(null);
    expect(missing.getSnapshot().status).toBe("unsaved");
    expect(missing.getSnapshot().error).toContain("memory");
    const quota = new MemoryStorage();
    quota.setItem = () => { throw new Error("Quota exceeded"); };
    const store = createTrainingStore(quota);
    store.update(progress => ({ ...progress, costs: { ...progress.costs, price: 9900 } }));
    expect(store.getSnapshot().status).toBe("unsaved");
    expect(store.getSnapshot().error).toContain("Quota exceeded");
    expect(JSON.parse(store.exportData()).costs.price).toBe(9900);
    expect(quota.getItem(trainingStorageKey)).toBeNull();
  });
  it("reports invalid updates and failed resets rather than claiming they were saved", () => {
    const storage = new MemoryStorage();
    const store = createTrainingStore(storage);
    expect(store.update(progress => ({ ...progress, costs: { ...progress.costs, price: -1 } }))).toBe(false);
    expect(store.getSnapshot().error).toContain("invalid");
    expect(store.getSnapshot().progress.costs.price).toBe(2900);
    storage.removeItem = () => { throw new Error("Removal denied"); };
    expect(store.reset()).toBe(false);
    expect(store.getSnapshot().error).toContain("could not be cleared");
  });
});
