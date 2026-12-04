import type { Metadata } from "next";
import { MigrationMap } from "@/components/migration-map";
import "./migration-map.css";

export const metadata: Metadata = {
  title: "Azure Subscription Migration Map",
  description: "Plan and track an Azure source-to-destination subscription migration."
};

export default function MigrationMapPage() {
  return <MigrationMap />;
}
