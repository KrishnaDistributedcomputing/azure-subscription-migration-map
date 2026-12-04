import type { Metadata } from "next";
import { FoodLanding } from "@/components/food-landing";

export const metadata: Metadata = {
  title: "SocialDesk | Small batches. Big possibilities.",
  description: "Explore a fresh food-business concept: an original storefront, scheduled-drop demo, kitchen prep, and marketing ideas. No live commerce."
};

export default function Home() { return <FoodLanding />; }
