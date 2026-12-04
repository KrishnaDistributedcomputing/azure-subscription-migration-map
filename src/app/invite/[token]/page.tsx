import { notFound } from "next/navigation";
import { AcceptInvitation } from "@/components/accept-invitation";
import { AuthForm } from "@/components/auth-form";
import { serverDatabase } from "@/lib/server";
import { hasDatabase } from "@/lib/supabase";
import { invitationToken } from "@/lib/organizations";
import { accountLabel } from "@/lib/accounts";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false }, referrer: "no-referrer" };
export default async function Invite({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!invitationToken.safeParse(token).success) notFound();
  if (!hasDatabase()) return <AuthForm configured={false} initialError="Invitations require a live organization database. This local preview cannot accept invitations." next={`/invite/${token}`} />;
  const db = await serverDatabase();
  const { data: { user }, error } = await db.auth.getUser();
  if (error || !user) return <AuthForm configured initialError="" next={`/invite/${token}`} />;
  return <AcceptInvitation token={token} email={accountLabel(user)} />;
}
