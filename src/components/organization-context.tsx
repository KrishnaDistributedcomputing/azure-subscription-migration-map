"use client";

import { createContext, useContext } from "react";
import type { OrganizationAccess } from "@/lib/organizations";

export const OrganizationContext = createContext<OrganizationAccess | null>(null);
export function useOrganization() {
  const organization = useContext(OrganizationContext);
  if (!organization) throw new Error("An organization is required to open this workspace.");
  return organization;
}
