import { NextResponse } from "next/server";
import { adminDatabase } from "@/lib/server";
import { hashKey } from "@/lib/crypto";
import { ingestionSchema } from "@/lib/models";

export async function POST(request: Request) {
  const authorization = request.headers.get("authorization");
  if (!authorization || !/^Bearer sd_[a-f0-9]{64}$/.test(authorization)) {
    return NextResponse.json({ error: "A valid bearer ingestion key is required." }, { status: 401 });
  }
  try {
    const text = await request.text();
    if (Buffer.byteLength(text) > 65536) return NextResponse.json({ error: "The maximum payload is 64 KB." }, { status: 413 });
    let parsed: unknown;
    try { parsed = JSON.parse(text); }
    catch { return NextResponse.json({ error: "The request must be valid JSON." }, { status: 400 }); }
    const payload = ingestionSchema.safeParse(parsed);
    if (!payload.success) return NextResponse.json({ error: "Invalid lead payload.", issues: payload.error.issues }, { status: 400 });
    const admin = adminDatabase();
    const { data: key, error: keyError } = await admin.from("lead_keys").select("owner_id,organization_id").eq("token_hash", hashKey(authorization.slice(7))).maybeSingle();
    if (keyError) throw new Error("Ingestion key lookup failed.");
    if (!key) return NextResponse.json({ error: "The ingestion key is invalid or revoked." }, { status: 401 });
    const rows = payload.data.leads.map(lead => ({ ...lead, owner_id: key.owner_id, organization_id: key.organization_id, stage: "new" as const }));
    const { data, error } = await admin.from("leads").upsert(rows, {
      onConflict: "organization_id,platform,external_id", ignoreDuplicates: true
    }).select("id");
    if (error) throw new Error("Lead ingestion failed. Check the database migration and retry.");
    return NextResponse.json({ received: rows.length, created: data.length, duplicates: rows.length - data.length });
  } catch (error) {
    console.error("[SocialDesk ingestion]", error instanceof Error ? error.message : "Unexpected error");
    return NextResponse.json({ error: "Lead ingestion is unavailable. Contact the workspace owner." }, { status: 503 });
  }
}
