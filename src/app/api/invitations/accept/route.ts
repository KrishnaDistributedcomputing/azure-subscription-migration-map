import { NextResponse } from "next/server";
import { z } from "zod";
import { AccessError, requireSameOrigin, routeError, serverDatabase } from "@/lib/server";
import { invitationToken, organizationPath } from "@/lib/organizations";
import { hashKey } from "@/lib/crypto";

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const { token } = z.object({ token: invitationToken }).parse(await request.json());
    const db = await serverDatabase();
    const { data: { user }, error: authError } = await db.auth.getUser();
    if (authError || !user) throw new AccessError("Sign in before accepting an invitation.", 401);
    const { data, error } = await db.rpc("accept_organization_invite", { p_token_hash: hashKey(token) });
    if (error) throw new Error("This invitation is unavailable, expired, used, or belongs to another username.");
    return NextResponse.json({ path: organizationPath(data) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}
