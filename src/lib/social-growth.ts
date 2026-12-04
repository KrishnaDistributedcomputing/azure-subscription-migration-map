import { placeDemoOrder, type CatalogProduct, type FoodDemoState } from "./food-demo";
import { foodChannels, isSocialPlatform, isStoreCategory, platformDetails, socialPlatforms, storeCategories, storeTemplates, type SocialPlatform, type StoreCategory } from "./social-stores";

export type GrowthIdea = { id: string; title: string; notes: string; done: boolean };
export type SocialEntryKind = "post" | "creator" | "community";
export type SocialEntry = { id: string; title: string; caption: string; category: StoreCategory; platform: SocialPlatform; kind: SocialEntryKind; interactions: number };
const entryKinds: SocialEntryKind[] = ["post", "creator", "community"];
export const socialLibrary: SocialEntry[] = storeCategories.flatMap((category, index) => entryKinds.map((kind, offset) => ({
  id: `${category}-${kind}`, category, kind, platform: socialPlatforms[(index + offset) % socialPlatforms.length],
  title: `${storeTemplates[category].brand} ${kind === "post" ? "process story" : kind === "creator" ? "sample creator" : "local community"}`,
  caption: `${kind === "post" ? "Show the process and a clear store invitation." : kind === "creator" ? "Plan a relevant collaboration and disclose the relationship." : "Offer a useful local tip before promoting an offer."} ${storeTemplates[category].tags.map(tag => `#${tag}`).join(" ")}`,
  interactions: 80 + index * 24 + offset * 35
})));
export const growthTactics = [
  { id: "offer", title: "Make your signature offer clear", notes: "Explain who it helps, what makes it different, and the next buying step." },
  { id: "teach", title: "Teach before you sell", notes: "Plan one useful process tip, demonstration, or behind-the-scenes post." },
  { id: "path", title: "Simplify the path to your store", notes: "Review your profile call to action, product details, and sample fulfillment information." },
  { id: "partner", title: "Plan a relevant collaboration", notes: "Find an aligned local creator or business. Agree scope and disclose paid relationships." },
  { id: "consent", title: "Invite permission-based follow-up", notes: "Explain the value of updates and provide a clear opt-out. Never scrape contact details." },
  { id: "measure", title: "Review one growth experiment", notes: "Choose a hypothesis and success measure. Real attribution needs authorized analytics." },
  { id: "return", title: "Give customers a reason to return", notes: "Plan a useful thank-you, replenishment reminder, or next-release invitation for eligible customers." }
];
export function searchSocialLibrary(query: string, platform: SocialPlatform | "all", category: StoreCategory | "all", kind: SocialEntryKind | "all", minimum = 0) {
  if (query.length > 120 || (platform !== "all" && !isSocialPlatform(platform)) || (category !== "all" && !isStoreCategory(category)) || (kind !== "all" && !entryKinds.includes(kind)) || !Number.isInteger(minimum) || minimum < 0 || minimum > 300) throw new Error("Choose supported sample search filters.");
  const term = query.trim().toLowerCase();
  return socialLibrary.filter(entry => (platform === "all" || entry.platform === platform) && (category === "all" || entry.category === category) && (kind === "all" || entry.kind === kind)
    && entry.interactions >= minimum && `${entry.title} ${entry.caption} ${platformDetails[entry.platform].label} ${storeTemplates[entry.category].label}`.toLowerCase().includes(term));
}
export function planGrowthIdea(ideas: GrowthIdea[], sourceId: string): GrowthIdea[] {
  if (ideas.some(idea => idea.id === sourceId)) throw new Error("That idea is already in this store's growth plan.");
  const source = growthTactics.find(item => item.id === sourceId) ?? socialLibrary.find(item => item.id === sourceId) ?? foodChannels.find(item => `channel-${item.id}` === sourceId);
  if (!source) throw new Error("That sample growth source is unavailable.");
  const title = "title" in source ? source.title : `Review ${source.name} for food sales`;
  const notes = "notes" in source ? source.notes : "caption" in source ? source.caption : source.purpose;
  return [...ideas, { id: sourceId, title, notes, done: false }];
}
export function addCustomGrowthIdea(ideas: GrowthIdea[], title: string, notes: string): GrowthIdea[] {
  if (!title.trim() || title.trim().length > 80 || !notes.trim() || notes.trim().length > 240) throw new Error("Add a title of 1-80 characters and notes of 1-240 characters.");
  if (ideas.some(idea => idea.title.toLowerCase() === title.trim().toLowerCase())) throw new Error("That title is already in your growth plan.");
  const next = 1 + Math.max(0, ...ideas.map(idea => Number(idea.id.replace(/^custom-/, ""))).filter(Number.isFinite));
  return [...ideas, { id: `custom-${next}`, title: title.trim(), notes: notes.trim(), done: false }];
}
export function changeGrowthIdea(ideas: GrowthIdea[], id: string, remove = false) {
  if (!ideas.some(idea => idea.id === id)) throw new Error("That growth idea is not in this plan.");
  return remove ? ideas.filter(idea => idea.id !== id) : ideas.map(idea => idea.id === id ? { ...idea, done: !idea.done } : idea);
}

export type RetentionSegment = "new" | "repeat" | "vip" | "at-risk";
export type RetentionCustomer = { name: string; purchases: number; total: number; ageDays: number; consented: boolean; segment: RetentionSegment };
export const retentionLabels: Record<RetentionSegment, string> = { new: "New shoppers", repeat: "Repeat buyers", vip: "VIP value", "at-risk": "At risk" };
export function retentionSegment(purchases: number, total: number, ageDays: number): RetentionSegment {
  if (!Number.isInteger(purchases) || purchases < 1 || !Number.isInteger(total) || total < 0 || !Number.isInteger(ageDays) || ageDays < 0) throw new Error("The sample customer history is invalid.");
  if (ageDays >= 30) return "at-risk";
  if (total >= 10000) return "vip";
  return purchases >= 2 ? "repeat" : "new";
}
export function retentionCustomers(state: FoodDemoState): RetentionCustomer[] {
  const customers = new Map<string, Omit<RetentionCustomer, "segment">>();
  for (const order of state.orders) {
    // Seed purchase ages and consent are fictional; new practice orders use day zero.
    const ageDays = order.id === "DEMO-1001" ? 2 : order.id === "DEMO-1002" ? 12 : order.id === "DEMO-1003" ? 45 : 0;
    const previous = customers.get(order.customer);
    customers.set(order.customer, {
      name: order.customer, purchases: (previous?.purchases ?? 0) + 1, total: (previous?.total ?? 0) + order.total,
      ageDays: Math.min(previous?.ageDays ?? ageDays, ageDays), consented: ["Alex (fictional)", "Robin (fictional)"].includes(order.customer)
    });
  }
  return [...customers.values()].map(customer => ({ ...customer, segment: retentionSegment(customer.purchases, customer.total, customer.ageDays) }));
}
export function repeatDemoPurchase(state: FoodDemoState, products: readonly CatalogProduct[], customer: string, pickup: string) {
  if (!state.orders.some(order => order.customer === customer)) throw new Error("Choose an existing fictional customer.");
  const product = products[0];
  if (!product) throw new Error("The sample store has no product for a return purchase.");
  const next = placeDemoOrder(state, { [product.id]: 1 }, pickup, false, products);
  return { ...next, orders: next.orders.map((order, index) => index === 0 ? { ...order, customer } : order) };
}
export type RetentionGoal = "thank-you" | "win-back" | "reward";
export type RetentionPlan = { id: string; customer: string; goal: RetentionGoal; reviewed: boolean };
export const retentionGoals: Record<RetentionGoal, string> = { "thank-you": "Thank-you follow-up", "win-back": "Win-back invitation", reward: "Loyalty reward idea" };
export const isRetentionGoal = (value: unknown): value is RetentionGoal => typeof value === "string" && Object.hasOwn(retentionGoals, value);
export function planRetentionAction(plans: RetentionPlan[], customers: RetentionCustomer[], name: string, goal: RetentionGoal) {
  const customer = customers.find(customer => customer.name === name);
  if (!customer) throw new Error("Choose an existing fictional customer.");
  if (!customer.consented) throw new Error("This fictional customer is not opted in. Do not plan outreach.");
  if (!isRetentionGoal(goal)) throw new Error("Choose a supported retention goal.");
  const id = `${name}:${goal}`;
  if (plans.some(plan => plan.id === id)) throw new Error("That retention action is already planned.");
  return [...plans, { id, customer: name, goal, reviewed: false }];
}
export function reviewRetentionPlan(plans: RetentionPlan[], id: string) {
  if (!plans.some(plan => plan.id === id)) throw new Error("That retention action is unavailable.");
  return plans.map(plan => plan.id === id ? { ...plan, reviewed: !plan.reviewed } : plan);
}

export type GrowthGoal = "audience" | "sales" | "retention";
export const growthGoals: Record<GrowthGoal, string> = { audience: "Grow an audience", sales: "Increase store visits", retention: "Encourage repeat purchases" };
export const isGrowthGoal = (value: unknown): value is GrowthGoal => typeof value === "string" && Object.hasOwn(growthGoals, value);
export function growthCalendar(goal: GrowthGoal) {
  if (!isGrowthGoal(goal)) throw new Error("Choose a supported growth goal.");
  const order = goal === "audience" ? [1, 3, 0, 4, 2, 5, 6] : goal === "sales" ? [0, 2, 1, 3, 5, 4, 6] : [4, 6, 1, 3, 0, 2, 5];
  return order.map((index, day) => ({ day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][day], ...growthTactics[index] }));
}
