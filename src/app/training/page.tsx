import type { Metadata } from "next";
import { BusinessTraining } from "@/components/business-training";

export const metadata: Metadata = {
  title: "SocialDesk | Practical business training",
  description: "Learn demand forecasting, stock monitoring, resource planning, and ten digital business models through guided practice, cost worksheets, and self-study knowledge checks."
};
export default async function Training({ searchParams }: { searchParams: Promise<{ lesson?: string | string[] }> }) {
  const { lesson } = await searchParams;
  return <BusinessTraining initialLesson={lesson} />;
}
