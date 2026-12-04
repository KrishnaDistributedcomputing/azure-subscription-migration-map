import { cartTotal, demoPickups, demoProducts, initialFoodDemo, type CatalogProduct, type DemoProduct, type FoodDemoState } from "./food-demo";

export const storeCategories = ["food", "fashion", "beauty", "crafts", "digital", "services"] as const;
export type StoreCategory = typeof storeCategories[number];
export const socialPlatforms = ["instagram", "tiktok", "facebook", "whatsapp", "pinterest", "youtube"] as const;
export type SocialPlatform = typeof socialPlatforms[number];
export type StoreProduct = CatalogProduct & { foodArt?: DemoProduct["art"]; visual: number };
type StoreTemplate = { label: string; brand: string; story: string; release: string; tags: string[]; products: StoreProduct[]; physical: boolean };
const product = (id: string, name: string, detail: string, price: number, capacity: number, visual: number): StoreProduct => ({ id, name, detail, price, capacity, visual });

export const storeTemplates: Record<StoreCategory, StoreTemplate> = {
  food: {
    label: "Food & drinks", brand: "Sunday & Slow", story: "Small-batch bakes. A slower kind of Saturday.", release: initialFoodDemo.title,
    tags: ["food", "bakery", "smallbatch"], physical: true,
    products: demoProducts.map((item, visual) => ({ ...item, foodArt: item.art, visual }))
  },
  fashion: {
    label: "Fashion & accessories", brand: "Thread & Form", story: "Thoughtful everyday pieces. A little less ordinary.", release: "The weekend wardrobe edit",
    tags: ["fashion", "style", "slowfashion"], physical: true,
    products: [product("tee", "Everyday cotton tee", "Relaxed fit. One sample size.", 3600, 18, 0), product("tote", "Canvas market tote", "A roomy everyday companion.", 2800, 24, 1), product("cap", "Weekend studio cap", "A soft, adjustable sample style.", 2400, 12, 2)]
  },
  beauty: {
    label: "Beauty & wellness", brand: "Petal Studio", story: "Small rituals, thoughtfully presented. Fictional products only.", release: "The daily ritual collection",
    tags: ["beauty", "wellness", "rituals"], physical: true,
    products: [product("serum", "Daily ritual serum", "Illustrative bottle. No efficacy claims.", 3200, 18, 0), product("balm", "Pocket care balm", "A fictional everyday care product.", 1600, 24, 1), product("soap", "Studio soap duo", "A sample gift-ready pair.", 2200, 12, 2)]
  },
  crafts: {
    label: "Crafts & handmade", brand: "Clay & Kind", story: "Handmade objects with a little character.", release: "The makers' weekend collection",
    tags: ["crafts", "handmade", "ceramics"], physical: true,
    products: [product("vase", "Little studio vase", "A fictional hand-shaped keepsake.", 4200, 18, 0), product("mug", "Slow morning mug", "A sample glazed everyday cup.", 2600, 24, 1), product("candle", "Evening candle", "An illustrative small-batch candle.", 1800, 12, 2)]
  },
  digital: {
    label: "Digital products", brand: "Bright Kit", story: "Useful tools for your next creative chapter.", release: "The creator toolkit release",
    tags: ["digital", "templates", "creator"], physical: false,
    products: [product("planner", "Creator content planner", "Sample license. No real download.", 1900, 18, 0), product("presets", "Studio preset pack", "Illustrative digital editing tools.", 2900, 24, 1), product("guide", "Launch checklist guide", "A fictional downloadable resource.", 1200, 12, 2), product("recipe-kit", "Recipe ebook template", "A fictional food creator publishing kit.", 1500, 18, 2), product("menu-kit", "Social menu graphics kit", "Illustrative food product promotion assets.", 2200, 24, 1), product("meal-plan", "Meal-plan template", "A sample planning layout, not nutrition advice.", 1000, 12, 0)]
  },
  services: {
    label: "Services & experiences", brand: "Local Loop", story: "Make room for a helpful local connection.", release: "The weekend appointment menu",
    tags: ["services", "local", "workshop"], physical: false,
    products: [product("session", "Creative coaching session", "Sample appointment. No real booking.", 6500, 18, 0), product("workshop", "Weekend workshop seat", "A fictional group experience.", 4500, 24, 1), product("consult", "Brand review consultation", "An illustrative one-to-one service.", 8500, 12, 2)]
  }
};

export const platformDetails: Record<SocialPlatform, { label: string; style: string; prompt: string }> = {
  instagram: { label: "Instagram", style: "Visual product story", prompt: "Pair a strong product photograph with one clear invitation to your own store." },
  tiktok: { label: "TikTok", style: "Short-video discovery", prompt: "Show a useful process or product moment, then explain the next step." },
  facebook: { label: "Facebook", style: "Community catalog", prompt: "Share a relevant collection with your community and keep business details clear." },
  whatsapp: { label: "WhatsApp", style: "Conversation catalog", prompt: "Plan a permission-based catalog conversation. Never assume message consent." },
  pinterest: { label: "Pinterest", style: "Inspiration board", prompt: "Make a useful visual idea discoverable, with a clear path to the merchant store." },
  youtube: { label: "YouTube", style: "Video product shelf", prompt: "Teach, demonstrate, or tell your story alongside a useful store call to action." }
};
export const isStoreCategory = (value: unknown): value is StoreCategory => typeof value === "string" && storeCategories.some(category => category === value);
export const isSocialPlatform = (value: unknown): value is SocialPlatform => typeof value === "string" && socialPlatforms.some(platform => platform === value);

export function resolveStoreSelection(store?: unknown, platform?: unknown): { category: StoreCategory; platform: SocialPlatform; warning: string } {
  return {
    category: isStoreCategory(store) ? store : "food", platform: isSocialPlatform(platform) ? platform : "instagram",
    warning: (store !== undefined && !isStoreCategory(store)) || (platform !== undefined && !isSocialPlatform(platform))
      ? "That store or platform example is unavailable. A supported demo example is shown instead." : ""
  };
}
export function storeDemoUrl(category: StoreCategory, platform: SocialPlatform, tab?: string) {
  const query = new URLSearchParams();
  if (tab) query.set("tab", tab);
  if (category !== "food") query.set("store", category);
  if (platform !== "instagram") query.set("platform", platform);
  return `/demo${query.size ? `?${query}` : ""}`;
}
export function initialStoreDemo(category: StoreCategory): FoodDemoState {
  if (category === "food") return initialFoodDemo;
  const products = storeTemplates[category].products;
  const [first, second, third] = products;
  if (!first || !second || !third) throw new Error("The sample store needs three products.");
  const items = [{ [first.id]: 2, [second.id]: 4 }, { [third.id]: 1, [first.id]: 1 }, { [second.id]: 2 }];
  return {
    title: storeTemplates[category].release, drop: "open",
    orders: items.map((cart, index) => ({
      id: `DEMO-${1001 + index}`, customer: ["Alex (fictional)", "Sam (fictional)", "Robin (fictional)"][index],
      pickup: demoPickups[index === 1 ? 1 : 0], items: cart, total: cartTotal(cart, false, products),
      status: index === 0 ? "confirmed" : index === 1 ? "packed" : "collected"
    }))
  };
}

export type FoodChannelGroup = "social" | "owned" | "ordering" | "marketplace" | "delivery" | "discovery";
export type FoodChannel = { id: string; name: string; group: FoodChannelGroup; purpose: string; url: string; platform?: SocialPlatform };
export const foodChannelGroups: Record<FoodChannelGroup, string> = {
  social: "Social discovery", owned: "Your own online store", ordering: "Restaurant ordering",
  marketplace: "Product marketplaces", delivery: "Delivery marketplaces", discovery: "Local discovery"
};
export const foodChannels: FoodChannel[] = [
  ...socialPlatforms.map(platform => ({ id: platform, name: platformDetails[platform].label, group: "social" as const, purpose: "Audience building and eligible catalog or store-link journeys; native food checkout is not assumed.", url: platform === "whatsapp" ? "https://www.whatsapp.com/business/" : platform === "youtube" ? "https://www.youtube.com/" : `https://www.${platform}.com/`, platform })),
  { id: "shopify", name: "Shopify", group: "owned", purpose: "An owned online food store. Review food laws, shipping, payments, and restricted-product rules.", url: "https://www.shopify.com/sell/food" },
  { id: "woocommerce", name: "WooCommerce", group: "owned", purpose: "A WordPress commerce store with merchant-managed ordering and fulfillment.", url: "https://woocommerce.com/" },
  { id: "wix", name: "Wix", group: "owned", purpose: "A merchant website or restaurant store; ordering features require appropriate setup.", url: "https://www.wix.com/" },
  { id: "squarespace", name: "Squarespace", group: "owned", purpose: "A merchant website and eligible product store, with configured payment and fulfillment.", url: "https://www.squarespace.com/" },
  { id: "square", name: "Square Online", group: "ordering", purpose: "Merchant online ordering and food-commerce tools, subject to supported markets and terms.", url: "https://squareup.com/us/en/online-store" },
  { id: "gloriafood", name: "GloriaFood", group: "ordering", purpose: "Restaurant online-ordering tools; review local operations and provider requirements.", url: "https://www.gloriafood.com/" },
  { id: "toast", name: "Toast", group: "ordering", purpose: "Restaurant commerce and online-ordering services where supported.", url: "https://pos.toasttab.com/" },
  { id: "etsy", name: "Etsy", group: "marketplace", purpose: "Eligible food products under marketplace policies and applicable safety, labeling, and shipping rules.", url: "https://www.etsy.com/seller-handbook/article/1063591936651" },
  { id: "ubereats", name: "Uber Eats", group: "delivery", purpose: "Eligible merchant food ordering and delivery in supported service areas.", url: "https://merchants.ubereats.com/" },
  { id: "doordash", name: "DoorDash", group: "delivery", purpose: "Merchant ordering and delivery, with local onboarding and service-area requirements.", url: "https://merchants.doordash.com/" },
  { id: "deliveroo", name: "Deliveroo", group: "delivery", purpose: "Restaurant and eligible food-merchant delivery where its service operates.", url: "https://restaurants.deliveroo.com/" },
  { id: "grabfood", name: "GrabFood", group: "delivery", purpose: "Food-merchant ordering and delivery in supported regional markets.", url: "https://www.grab.com/" },
  { id: "foodpanda", name: "foodpanda", group: "delivery", purpose: "Food-merchant marketplace and delivery in supported local service areas.", url: "https://www.foodpanda.com/" },
  { id: "justeat", name: "Just Eat", group: "delivery", purpose: "Food ordering and delivery through the applicable local merchant program.", url: "https://www.justeattakeaway.com/" },
  { id: "google", name: "Google Business Profile", group: "discovery", purpose: "Local discovery, business information, and merchant or partner links; not a standalone food checkout.", url: "https://support.google.com/business/answer/3038177?hl=en" },
  { id: "yelp", name: "Yelp", group: "discovery", purpose: "Local business discovery and reviews; ordering may depend on external partners.", url: "https://business.yelp.com/" },
  { id: "tripadvisor", name: "Tripadvisor", group: "discovery", purpose: "Restaurant discovery and reputation; not assumed to provide merchant food checkout.", url: "https://www.tripadvisor.com/Owners" }
];
