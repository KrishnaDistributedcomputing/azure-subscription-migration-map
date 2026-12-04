import type { Metadata } from "next";
import { FoodDemo } from "@/components/food-demo";

export const metadata: Metadata = { title: "SocialDesk | Social storefront and growth demo", description: "Explore six fictional store categories, social styles, growth planning, sample search, retention, and food sales channels. No live commerce." };
export default async function Demo({ searchParams }: { searchParams: Promise<{ tab?: string | string[]; store?: string | string[]; platform?: string | string[]; case?: string | string[] }> }) {
  const { tab, store, platform, case: useCase } = await searchParams;
  return <FoodDemo key={JSON.stringify([tab, store, platform, useCase])} initialTab={tab} initialStore={store} initialPlatform={platform} initialCase={useCase} />;
}
