import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSameOrigin, routeError } from "@/lib/server";
import { requireOrganization } from "@/lib/tenancy";
import { hashKey, newLeadKey } from "@/lib/crypto";

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const { db, organizationId } = await requireOrganization(request, true);
    const { label } = z.object({ label: z.string().trim().min(1).max(80) }).parse(await request.json());
    const key = newLeadKey();
    const { error } = await db.rpc("create_organization_key", {
      p_organization_id: organizationId, p_label: label, p_token_hash: hashKey(key)
    });
    if (error) throw new Error("Key creation failed. Check the database migration and the five-key limit.");
    return NextResponse.json({ key }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}

export async function DELETE(request: Request) {
  try {
    requireSameOrigin(request);
    const { db, organizationId } = await requireOrganization(request, true);
    const { id } = z.object({ id: z.uuid() }).parse(await request.json());
    const { error } = await db.rpc("revoke_organization_key", { p_organization_id: organizationId, p_key_id: id });
    if (error) throw new Error("The key could not be revoked.");
    return NextResponse.json({ ok: true });
  } catch (error) { return routeError(error); }
}
