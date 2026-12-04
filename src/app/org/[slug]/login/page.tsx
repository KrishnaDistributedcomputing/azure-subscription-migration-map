import { notFound } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { serverDatabase } from "@/lib/server";
import { hasDatabase } from "@/lib/supabase";
import { organizationSlug, previewOrganization } from "@/lib/organizations";

export const dynamic = "force-dynamic";
export default async function OrganizationLogin({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!organizationSlug.safeParse(slug).success) notFound();
  if (!hasDatabase()) {
    if (slug !== previewOrganization.slug) notFound();
    return <AuthForm configured={false} initialError="" organization={previewOrganization} />;
  }
  const db = await serverDatabase();
  const { data, error } = await db.rpc("lookup_organization", { p_slug: slug });
  if (error) throw new Error("The organization login page could not be loaded. Apply migration 003 and retry.");
  if (!data[0]) notFound();
  return <AuthForm configured initialError="" organization={data[0]} />;
}
