import { redirect } from "next/navigation";
import Link from "next/link";
import { PlatformOrganizations } from "@/components/platform-organizations";
import { adminDatabase, serverDatabase } from "@/lib/server";
import { hasDatabase } from "@/lib/supabase";
import { isPlatformAdmin } from "@/lib/tenancy";

export const dynamic = "force-dynamic";
export default async function Platform() {
  if (!hasDatabase()) return <PlatformOrganizations initialOrganizations={[]} preview />;
  const db = await serverDatabase();
  const { data: { user }, error: authError } = await db.auth.getUser();
  if (authError || !user) redirect("/login?next=/platform");
  if (!user.email_confirmed_at || !isPlatformAdmin(user.id)) return <main className="organization-page"><section className="panel settings-card"><h1>Platform administrator access required.</h1><p>Organization owners cannot provision unrelated customer organizations.</p><Link href="/organizations" className="button primary">Your organizations</Link></section></main>;
  const { data, error } = await adminDatabase().from("organizations").select("*").order("created_at", { ascending: false }).limit(100);
  if (error) throw new Error("Customer organizations could not be loaded. Apply migration 003 and retry.");
  return <PlatformOrganizations initialOrganizations={data} preview={false} />;
}
