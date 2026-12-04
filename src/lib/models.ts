import { z } from "zod";
import { currencyCode, currencyStep, type RegionalPreferences } from "./regions";
import type { Organization, OrganizationInvitation, OrganizationMember, OrganizationRole } from "./organizations";

export const platforms = ["instagram", "tiktok", "manual"] as const;
export const stages = ["new", "contacted", "qualified", "proposal", "won", "lost"] as const;
export type Platform = typeof platforms[number];
export type Stage = typeof stages[number];
export const stageLabels: Record<Stage, string> = {
  new: "New lead", contacted: "Contacted", qualified: "Qualified",
  proposal: "Proposal", won: "Won", lost: "Lost"
};
const baseLeadInput = z.object({
  name: z.string().trim().min(1, "Name is required.").max(120),
  handle: z.string().trim().max(100).default(""),
  email: z.union([z.email(), z.literal("")]).default(""),
  phone: z.string().trim().max(40).default(""),
  company: z.string().trim().max(120).default(""),
  platform: z.enum(platforms),
  stage: z.enum(stages),
  value: z.number().finite().min(0).max(999999999),
  currency: currencyCode.default("USD"),
  notes: z.string().max(5000).default(""),
  next_follow_up: z.union([z.iso.date(), z.literal("")]).transform(v => v || null).nullable()
});
function validateMoney(input: { value: number; currency: string }, context: z.RefinementCtx) {
  if (currencyCode.safeParse(input.currency).success && !z.number().multipleOf(currencyStep(input.currency)).safeParse(input.value).success) {
    context.addIssue({ code: "custom", path: ["value"], message: `Use the supported decimal precision for ${input.currency}.` });
  }
}
export const leadInput = baseLeadInput.superRefine(validateMoney);
export type LeadInput = z.infer<typeof leadInput>;
export const ingestionSchema = z.object({
  leads: z.array(baseLeadInput.omit({ stage: true }).extend({
    external_id: z.string().trim().min(1).max(200)
  }).superRefine(validateMoney)).min(1).max(50)
});
export type Lead = LeadInput & {
  id: string;
  owner_id: string;
  organization_id: string;
  external_id: string | null;
  created_at: string;
  updated_at: string;
};
export type Connection = {
  id: string;
  owner_id: string;
  organization_id: string;
  provider: "instagram" | "tiktok";
  account_id: string;
  account_name: string;
  connected_at: string;
  expires_at: string;
};
export type LeadKey = { id: string; label: string; created_at: string };
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Table<Row, Insert, Update = Partial<Insert>> = {
  Row: Row; Insert: Insert; Update: Update; Relationships: [];
};
export type Database = {
  public: {
    Tables: {
      leads: Table<Lead, LeadInput & { owner_id: string; organization_id: string; id?: string; external_id?: string | null }>;
      organizations: Table<Organization, Omit<Organization, "id" | "created_at">>;
      organization_memberships: Table<
        { organization_id: string; user_id: string; role: OrganizationRole; created_at: string },
        { organization_id: string; user_id: string; role: OrganizationRole }
      >;
      account_preferences: Table<RegionalPreferences & { owner_id: string }, RegionalPreferences & { owner_id: string }>;
      social_connections: Table<Connection, Omit<Connection, "id" | "connected_at"> & { id?: string }>;
      social_credentials: Table<
        { connection_id: string; encrypted_token: string },
        { connection_id: string; encrypted_token: string }
      >;
      lead_keys: Table<
        LeadKey & { owner_id: string; organization_id: string; token_hash: string },
        { id?: string; owner_id: string; organization_id: string; label: string; token_hash: string }
      >;
    };
    Views: Record<string, never>;
    Functions: {
      submit_product_feedback: {
        Args: { p_token: string; p_rate_key: string; p_request_id: string; p_interest: string; p_amount: number | null; p_currency: string; p_billing_period: string; p_comments: string; p_consent: boolean };
        Returns: string;
      };
      create_demo_workspace: { Args: Record<string, never>; Returns: Pick<Organization, "id" | "name" | "slug">[] };
      create_owned_organization: { Args: { p_name: string }; Returns: Pick<Organization, "id" | "name" | "slug">[] };
      local_account_id: { Args: { p_username: string }; Returns: string | null };
      save_social_connection: {
        Args: {
          p_organization_id: string; p_owner_id: string; p_provider: string; p_account_id: string;
          p_account_name: string; p_expires_at: string; p_encrypted_token: string;
        };
        Returns: string;
      };
      lookup_organization: { Args: { p_slug: string }; Returns: Pick<Organization, "id" | "name" | "slug">[] };
      provision_organization: {
        Args: { p_name: string; p_slug: string; p_email: string; p_token_hash: string; p_actor: string };
        Returns: string;
      };
      renew_initial_owner_invite: {
        Args: { p_organization_id: string; p_email: string; p_token_hash: string; p_actor: string }; Returns: undefined;
      };
      list_organization_members: { Args: { p_organization_id: string }; Returns: OrganizationMember[] };
      list_organization_invitations: { Args: { p_organization_id: string }; Returns: OrganizationInvitation[] };
      create_organization_invite: {
        Args: { p_organization_id: string; p_email: string; p_role: OrganizationRole; p_token_hash: string };
        Returns: string;
      };
      revoke_organization_invite: { Args: { p_organization_id: string; p_invitation_id: string }; Returns: undefined };
      accept_organization_invite: { Args: { p_token_hash: string }; Returns: string };
      manage_organization_member: {
        Args: { p_organization_id: string; p_user_id: string; p_role: OrganizationRole | null }; Returns: undefined;
      };
      create_organization_key: {
        Args: { p_organization_id: string; p_label: string; p_token_hash: string }; Returns: undefined;
      };
      revoke_organization_key: { Args: { p_organization_id: string; p_key_id: string }; Returns: undefined };
      delete_organization_connection: { Args: { p_organization_id: string; p_connection_id: string }; Returns: undefined };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export function metrics(leads: Lead[], currency: string) {
  const active = leads.filter(l => l.currency === currency && l.stage !== "won" && l.stage !== "lost");
  const closed = leads.filter(l => l.stage === "won" || l.stage === "lost");
  const won = leads.filter(l => l.stage === "won");
  return {
    total: leads.length,
    pipeline: active.reduce((sum, l) => sum + l.value, 0),
    won: won.filter(l => l.currency === currency).reduce((sum, l) => sum + l.value, 0),
    conversion: closed.length ? Math.round(won.length / closed.length * 100) : 0
  };
}

export function filterLeads(leads: Lead[], query: string, platform: string, stage: string) {
  const q = query.trim().toLowerCase();
  return leads.filter(l =>
    (!q || [l.name, l.handle, l.email, l.company].some(s => s.toLowerCase().includes(q))) &&
    (platform === "all" || l.platform === platform) &&
    (stage === "all" || l.stage === stage)
  );
}

export function toCsv(leads: Lead[]) {
  const cell = (value: string | number | null) => {
    let text = String(value ?? "");
    if (/^[\s]*[=+\-@\t\r]/.test(text)) text = "'" + text;
    return `"${text.replaceAll('"', '""')}"`;
  };
  const keys = ["name", "handle", "email", "phone", "company", "platform", "stage", "value", "currency", "notes", "next_follow_up"] as const;
  return [keys.map(cell).join(","), ...leads.map(l => keys.map(k => cell(l[k])).join(","))].join("\r\n");
}
