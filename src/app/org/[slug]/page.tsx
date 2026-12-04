import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { Workspace } from "@/components/workspace";
import { AccessError, serverDatabase } from "@/lib/server";
import { hasDatabase } from "@/lib/supabase";
import { requireOrganizationId } from "@/lib/tenancy";
import { countryCode } from "@/lib/regions";
import { accountLabel } from "@/lib/accounts";
import { canManageOrganization, organizationPath, organizationSlug, previewOrganization, type OrganizationRole } from "@/lib/organizations";

export const dynamic = "force-dynamic";
export default async function OrganizationWorkspace({ params, searchParams }: {
  params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  if (!organizationSlug.safeParse(slug).success) notFound();
  const view = z.enum(["overview", "leads", "pipeline", "followups", "integrations", "settings", "team"]).safeParse(query.view);
  const props = {
    initialView: view.success ? view.data : "overview" as const,
    initialError: typeof query.error === "string" ? query.error : "",
    justConnected: typeof query.connected === "string",
    now: new Date().getTime()
  };
  if (!hasDatabase()) {
    if (slug !== previewOrganization.slug) notFound();
    return <Workspace preview email="alex@studio.example" userId="preview" organization={previewOrganization} {...props} />;
  }
  const db = await serverDatabase();
  const { data: { user }, error: authError } = await db.auth.getUser();
  if (authError || !user) redirect(`${organizationPath(slug)}/login`);
  const { data: organizations, error } = await db.rpc("lookup_organization", { p_slug: slug });
  if (error) throw new Error("Organization access could not be loaded. Apply migration 003 and retry.");
  const organization = organizations[0];
  if (!organization) notFound();
  let role: OrganizationRole;
  try {
    role = (await requireOrganizationId(organization.id)).role;
  } catch (error) {
    if (!(error instanceof AccessError) || error.status !== 403) throw error;
    return <main className="organization-page"><section className="panel settings-card"><h1>Organization access required.</h1><p>Your account does not belong to {organization.name}. Ask its administrator for an invitation.</p><Link className="button primary" href="/organizations">Choose another organization</Link><Link className="button secondary" href={`${organizationPath(slug)}/login`}>Sign in with another account</Link></section></main>;
  }
  const country = countryCode.safeParse(user.user_metadata.country_code);
  const { data: metadata, error: metadataError } = await db.from("organizations").select("is_demo").eq("id", organization.id).single();
  if (metadataError) throw new Error("Workspace details could not be loaded. Apply migration 006 and retry.");
  if (["team", "integrations"].includes(props.initialView) && !canManageOrganization(role)) {
    props.initialView = "overview";
    props.initialError = "Organization administrator access is required for users and integrations.";
  }
  return <Workspace key={`${organization.id}:${role}`} preview={false} email={accountLabel(user)} userId={user.id}
    organization={{ ...organization, is_demo: metadata.is_demo, role }} suggestedCountry={country.success ? country.data : undefined} {...props} />;
}
