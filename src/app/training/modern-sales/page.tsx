import type { Metadata } from "next";
import { ModernSalesTraining } from "@/components/modern-sales-training";

export const metadata: Metadata = {
  title: "SocialDesk | Modern Sales Channels Training",
  description: "A six-hour self-study and workshop course: seven modules, thirteen lead-to-support channel playbooks, nineteen lessons, structured workbooks, metrics, evidence review, and a 90-day operating brief."
};
export default async function ModernSales({ searchParams }: { searchParams: Promise<{ lesson?: string | string[] }> }) {
  const { lesson } = await searchParams;
  return <ModernSalesTraining initialLesson={lesson} />;
}
