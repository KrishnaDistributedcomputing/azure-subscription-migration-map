import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDatabase, requireSameOrigin, routeError } from "@/lib/server";
import { requireOrganization } from "@/lib/tenancy";
import { decryptToken, encryptToken } from "@/lib/crypto";
import { fetchProfile, refreshToken, tokenSchema } from "@/lib/providers";

async function ownedConnection(request: Request, id: string) {
  z.uuid().parse(id);
  const { db, user, organizationId } = await requireOrganization(request, true);
  const { data, error } = await db.from("social_connections").select("*").eq("id", id).eq("organization_id", organizationId).single();
  if (error || !data) throw new Error("This connection could not be found.");
  return { connection: data, user, db, organizationId };
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    requireSameOrigin(request);
    const { connection, db, organizationId } = await ownedConnection(request, (await context.params).id);
    const { error } = await db.rpc("delete_organization_connection", { p_organization_id: organizationId, p_connection_id: connection.id });
    if (error) throw new Error("Could not remove the connection. Please retry.");
    return NextResponse.json({ ok: true });
  } catch (error) { return routeError(error); }
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    requireSameOrigin(request);
    const { connection, user, organizationId } = await ownedConnection(request, (await context.params).id);
    const admin = adminDatabase();
    const { data, error } = await admin.from("social_credentials").select("encrypted_token").eq("connection_id", connection.id).single();
    if (error || !data) throw new Error("The stored credentials are unavailable. Reconnect the account.");
    let token = tokenSchema.parse(JSON.parse(decryptToken(data.encrypted_token)));
    let expiresAt = connection.expires_at;
    const remaining = new Date(expiresAt).getTime() - Date.now();
    if (connection.provider === "tiktok" || remaining < 7 * 86400000) {
      token = await refreshToken(connection.provider, token);
      expiresAt = new Date(Date.now() + token.expires_in * 1000).toISOString();
    }
    const profile = await fetchProfile(connection.provider, token.access_token);
    const { error: saveError } = await admin.rpc("save_social_connection", {
      p_organization_id: organizationId, p_owner_id: user.id, p_provider: connection.provider,
      p_account_id: profile.id, p_account_name: profile.name,
      p_expires_at: expiresAt, p_encrypted_token: encryptToken(JSON.stringify(token))
    });
    if (saveError) throw new Error("Could not save refreshed credentials. Please reconnect.");
    return NextResponse.json({ ok: true });
  } catch (error) { return routeError(error); }
}
