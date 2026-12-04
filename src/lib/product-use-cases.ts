import { z } from "zod";
import { platformPlaybooks, playbookCategories, type PlaybookGoal } from "./platform-playbooks";
import { storeDemoUrl, type StoreCategory, type SocialPlatform } from "./social-stores";

type OfferSeed = { platform: string; title: string; price: number | null; unitCost: number; format: string; goal?: PlaybookGoal };
const seeds: OfferSeed[] = [
  { platform: "gumroad", title: "Small-batch recipe ebook", price: 1900, unitCost: 200, format: "24 original recipes and a launch checklist" },
  { platform: "payhip", title: "Weekly meal-planner kit", price: 1500, unitCost: 100, format: "Editable planning pages and a shopping-list template" },
  { platform: "etsy", title: "Bakery menu template collection", price: 1200, unitCost: 100, format: "Six original menu layouts with print instructions" },
  { platform: "stan", title: "Food creator starter toolkit", price: 2900, unitCost: 300, format: "Bio copy, product previews, and a content calendar" },
  { platform: "beacons", title: "Creator media-kit builder", price: 2400, unitCost: 200, format: "A factual portfolio template and brand-pitch worksheet" },
  { platform: "lemonsqueezy", title: "Kitchen inventory software", price: 3900, unitCost: 900, format: "A fictional monthly software tier with stock alerts" },
  { platform: "whop", title: "Food business operations club", price: 2900, unitCost: 800, format: "Monthly member access, templates, and peer sessions", goal: "community" },
  { platform: "skool", title: "Pop-up founders community", price: 3500, unitCost: 1000, format: "Monthly discussions, accountability, and group learning" },
  { platform: "circle", title: "Independent chef peer circle", price: 2500, unitCost: 700, format: "Monthly member conversations and scheduled office hours" },
  { platform: "substack", title: "The independent food letter", price: 800, unitCost: 200, format: "A fictional paid monthly newsletter subscription" },
  { platform: "beehiiv", title: "Neighborhood food dispatch", price: 1000, unitCost: 250, format: "A fictional monthly publication with local creator stories" },
  { platform: "kit", title: "The thoughtful creator newsletter", price: 900, unitCost: 200, format: "A fictional monthly editorial subscription and resource notes" },
  { platform: "udemy", title: "Bake your first sourdough course", price: 4900, unitCost: 900, format: "A fictional course price, before marketplace adjustments" },
  { platform: "maven", title: "Launch a food pop-up cohort", price: 29900, unitCost: 9000, format: "Four live sessions, exercises, and peer feedback" },
  { platform: "skillshare", title: "Food photography fundamentals", price: null, unitCost: 0, format: "A subscription-library class, not a directly priced course" },
  { platform: "thinkific", title: "The weekend baker school", price: 9900, unitCost: 2500, format: "A branded self-paced course and practice workbook" },
  { platform: "teachable", title: "Food creator video training", price: 12900, unitCost: 3000, format: "Six original lessons and downloadable exercises" },
  { platform: "kajabi", title: "Independent food business academy", price: 24900, unitCost: 8000, format: "A fictional training offer with lessons and coaching" },
  { platform: "podia", title: "Baking lesson and workbook bundle", price: 7900, unitCost: 1800, format: "A course, recipe workbook, and clear learning path" },
  { platform: "linkedin", title: "Pop-up launch consulting", price: 19900, unitCost: 7000, format: "Professional discovery leading to an agreed external service" },
  { platform: "upwork", title: "Menu website build package", price: 39900, unitCost: 16000, format: "A scoped technical service with milestones and revisions" },
  { platform: "contra", title: "Food brand design sprint", price: 34900, unitCost: 14000, format: "Original brand concepts, deliverables, and an agreed scope" },
  { platform: "topmate", title: "Creator offer review session", price: 6500, unitCost: 2500, format: "A fictional consultation with a clear agenda" },
  { platform: "partnerstack", title: "Kitchen software comparison guide", price: null, unitCost: 0, format: "Disclosed, vendor-approved software referral content" },
  { platform: "impact", title: "Creator cooking-tool recommendations", price: null, unitCost: 0, format: "Brand-approved affiliate content with clear disclosures" },
  { platform: "awin", title: "Home-chef gear collection", price: null, unitCost: 0, format: "Advertiser-approved recommendations, not your own checkout" },
  { platform: "collabstr", title: "Original food promotion video", price: 14900, unitCost: 6500, format: "An agreed creator-video package with explicit usage rights" },
  { platform: "content-rewards", title: "Authorized recipe-clip campaign", price: null, unitCost: 0, format: "A campaign brief with permission-cleared footage and reward rules" }
];
export type ProductUseCase = ReturnType<typeof createUseCase>;
function createUseCase(seed: OfferSeed, index: number) {
  const playbook = platformPlaybooks.find(item => item.id === seed.platform);
  if (!playbook) throw new Error(`Missing platform playbook for ${seed.platform}.`);
  const goal = seed.goal ?? playbook.goals[0];
  const store: StoreCategory = goal === "services" || goal === "content" ? "services" : "digital";
  const social: SocialPlatform = (["instagram", "tiktok", "facebook", "whatsapp", "pinterest", "youtube"] as const)[index % 6];
  const recurring = ["software", "community", "newsletter"].includes(goal);
  return { ...seed, id: seed.platform, platformName: playbook.name, goal, store, social, recurring, strategy: playbook.strategy, steps: playbook.launch, audience: playbook.audience, caveat: playbook.caveat, reach: 3600 + index * 320, visits: 180 + index * 12, conversion: 5, budget: 20 + index * 2 };
}
export const productUseCases = seeds.map(createUseCase);
export function findProductUseCase(value: unknown) { return typeof value === "string" ? productUseCases.find(item => item.id === value) : undefined; }
export function filterProductUseCases(query: string, goal: PlaybookGoal | "all" = "all") {
  if (query.length > 120 || (goal !== "all" && !Object.hasOwn(playbookCategories, goal))) throw new Error("Choose a supported use-case category and search of up to 120 characters.");
  const term = query.trim().toLowerCase();
  return productUseCases.filter(item => (goal === "all" || item.goal === goal) && `${item.title} ${item.platformName} ${item.format} ${playbookCategories[item.goal].title}`.toLowerCase().includes(term));
}
export const scenarioInput = z.object({
  visits: z.number().int().min(0).max(100000),
  conversion: z.number().min(0).max(100),
  budget: z.number().int().min(0).max(5000)
}).strict();
export function projectProductUseCase(item: ProductUseCase, values: z.infer<typeof scenarioInput>) {
  const input = scenarioInput.parse(values);
  const outcomes = Math.floor(input.visits * input.conversion / 100);
  const revenue = item.price === null ? null : outcomes * item.price;
  const contribution = revenue === null ? null : revenue - outcomes * item.unitCost - input.budget * 100;
  return { outcomes, revenue, contribution };
}
export function productUseCaseUrl(item: ProductUseCase) {
  return `${storeDemoUrl(item.store, item.social, "growth")}&case=${encodeURIComponent(item.id)}#use-cases`;
}
