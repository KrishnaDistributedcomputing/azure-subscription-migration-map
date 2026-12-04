import { NextResponse } from "next/server";
import { AccessError, requireSameOrigin, routeError, serverDatabase } from "@/lib/server";

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const db = await serverDatabase();
    const { data: { user }, error: authError } = await db.auth.getUser();
    if (authError || !user) throw new AccessError("Sign in to open your demo workspace.", 401);
    if (!user.email_confirmed_at) throw new AccessError("An active account is required to create a demo workspace.", 403);
    const { data, error } = await db.rpc("create_demo_workspace");
    if (error) {
      console.error("[SocialDesk] Demo workspace creation failed:", error.message);
      throw new AccessError("Your demo workspace could not be opened. Check migration 006 and your workspace access, then retry.", 503);
    }
    const organization = data?.[0];
    if (!organization) throw new Error("Demo creation did not return a workspace. Reload your organizations before retrying.");
    return NextResponse.json(organization, { status: 200, headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}
