import { NextResponse } from "next/server";
import { createOrganization } from "@/lib/organizations";
import { AccessError, requireSameOrigin, routeError, serverDatabase } from "@/lib/server";

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const db = await serverDatabase();
    const { data: { user }, error: authError } = await db.auth.getUser();
    if (authError || !user) throw new AccessError("Sign in to create your organization.", 401);
    if (!user.email_confirmed_at) throw new AccessError("An active account is required to create an organization.", 403);
    const input = createOrganization.parse(await request.json());
    const { data, error } = await db.rpc("create_owned_organization", { p_name: input.name });
    if (error) {
      console.error("[SocialDesk] Organization creation failed:", error.message);
      throw new AccessError("Your organization could not be created. Check migration 005 and retry.", 503);
    }
    const organization = data?.[0];
    if (!organization) throw new Error("Organization creation did not return a workspace. Please reload your organizations before retrying.");
    return NextResponse.json(organization, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}
