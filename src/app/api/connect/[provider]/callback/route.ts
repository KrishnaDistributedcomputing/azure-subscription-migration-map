import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDatabase, appUrl } from "@/lib/server";
import { requireOrganizationId } from "@/lib/tenancy";
import { organizationPath } from "@/lib/organizations";
import { exchangeCode, fetchProfile, providerSchema } from "@/lib/providers";
import { encryptToken } from "@/lib/crypto";

export async function GET(request: Request, context: { params: Promise<{ provider: string }> }) {
  const origin = appUrl();
  let destination = "/organizations";
  try {
    const provider = providerSchema.parse((await context.params).provider);
    const jar = await cookies();
    const cookie = jar.get(`sd_oauth_${provider}`);
    jar.delete({ name: `sd_oauth_${provider}`, path: `/api/connect/${provider}/callback` });
    const url = new URL(request.url);
    if (url.searchParams.has("error")) throw new Error("Account connection was declined. No changes were made.");
    if (!cookie) throw new Error("The connection request expired. Please try again.");
    const saved = z.object({ state: z.string(), user: z.string(), organization: z.uuid() }).parse(JSON.parse(cookie.value));
    const { db, user } = await requireOrganizationId(saved.organization, true);
    if (saved.user !== user.id || saved.state !== url.searchParams.get("state")) {
      throw new Error("The connection could not be verified. Sign in and try again.");
    }
    const { data: organization, error: organizationError } = await db.from("organizations").select("slug").eq("id", saved.organization).single();
    if (organizationError) throw new Error("This organization is no longer available.");
    destination = organizationPath(organization.slug);
    const code = url.searchParams.get("code");
    if (!code) throw new Error("The platform did not return an authorization code.");
    const token = await exchangeCode(provider, code);
    const profile = await fetchProfile(provider, token.access_token);
    const { error } = await adminDatabase().rpc("save_social_connection", {
      p_organization_id: saved.organization, p_owner_id: user.id, p_provider: provider,
      p_account_id: profile.id, p_account_name: profile.name,
      p_expires_at: new Date(Date.now() + token.expires_in * 1000).toISOString(),
      p_encrypted_token: encryptToken(JSON.stringify(token))
    });
    if (error) throw new Error("The account could not be saved. Check the database migration and retry.");
    return NextResponse.redirect(`${origin}${destination}?view=integrations&connected=${provider}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Account connection failed.";
    console.error("[SocialDesk OAuth]", message);
    return NextResponse.redirect(`${origin}${destination}?view=integrations&error=${encodeURIComponent(message)}`);
  }
}
