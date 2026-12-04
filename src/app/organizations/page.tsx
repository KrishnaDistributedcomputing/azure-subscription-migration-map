import { redirect } from "next/navigation";
import { OrganizationDirectory } from "@/components/organization-directory";
import { serverDatabase } from "@/lib/server";
import { hasDatabase } from "@/lib/supabase";
import { isPlatformAdmin } from "@/lib/tenancy";
import { organizationRole, previewOrganization } from "@/lib/organizations";
import { accountLabel } from "@/lib/accounts";

export const dynamic = "force-dynamic";
export default async function Organizations({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const initialError = typeof params.error === "string" ? params.error : "";
  if (!hasDatabase()) return <OrganizationDirectory organizations={[previewOrganization]} email="alex@studio.example" platformAdmin preview initialError={initialError} />;
  const db = await serverDatabase();
  const { data: { user }, error: authError } = await db.auth.getUser();
  if (authError || !user) redirect("/login");
  const [organizations, memberships] = await Promise.all([
    db.from("organizations").select("*").order("name"),
    db.from("organization_memberships").select("organization_id,role").eq("user_id", user.id)
  ]);
  if (organizations.error || memberships.error) throw new Error("Organizations could not be loaded. Apply migration 003 and retry.");
  const roles = new Map(memberships.data.map(membership => [membership.organization_id, membership.role]));
  return <OrganizationDirectory organizations={organizations.data.map(organization => ({
    ...organization, role: organizationRole.parse(roles.get(organization.id))
  }))} email={accountLabel(user)} platformAdmin={Boolean(user.email_confirmed_at) && isPlatformAdmin(user.id)} initialError={initialError} />;
}
