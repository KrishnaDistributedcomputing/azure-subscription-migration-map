import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDatabase, appUrl, requireSameOrigin, routeError } from "@/lib/server";
import { requirePlatformAdmin } from "@/lib/tenancy";
import { provisionOrganization } from "@/lib/organizations";
import { hashKey } from "@/lib/crypto";
import { username, usernameAuthEmail } from "@/lib/accounts";

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const user = await requirePlatformAdmin();
    const input = provisionOrganization.parse(await request.json());
    const token = randomBytes(32).toString("hex");
    const { data, error } = await adminDatabase().rpc("provision_organization", {
      p_name: input.name, p_slug: input.slug, p_email: usernameAuthEmail(input.username),
      p_token_hash: hashKey(token), p_actor: user.id
    });
    if (error) throw new Error(error.code === "23505" ? "This organization URL is already in use." : "Organization provisioning failed. Apply migration 003 and retry.");
    return NextResponse.json({ id: data, invitationUrl: `${appUrl()}/invite/${token}` }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}

export async function PATCH(request: Request) {
  try {
    requireSameOrigin(request);
    const user = await requirePlatformAdmin();
    const input = z.object({ id: z.uuid(), username }).parse(await request.json());
    const token = randomBytes(32).toString("hex");
    const { error } = await adminDatabase().rpc("renew_initial_owner_invite", {
      p_organization_id: input.id, p_email: usernameAuthEmail(input.username), p_token_hash: hashKey(token), p_actor: user.id
    });
    if (error) throw new Error("Cannot renew this invitation. Renewal is only allowed before the organization has an owner.");
    return NextResponse.json({ invitationUrl: `${appUrl()}/invite/${token}` }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}
