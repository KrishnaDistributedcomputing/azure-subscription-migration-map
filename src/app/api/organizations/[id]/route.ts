import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSameOrigin, routeError } from "@/lib/server";
import { requireOrganizationId } from "@/lib/tenancy";
import { inviteOrganizationMember, organizationRole } from "@/lib/organizations";
import { hashKey } from "@/lib/crypto";
import { appUrl } from "@/lib/server";
import { usernameAuthEmail } from "@/lib/accounts";

type Context = { params: Promise<{ id: string }> };
export async function GET(_request: Request, context: Context) {
  try {
    const { db, organizationId } = await requireOrganizationId((await context.params).id, true);
    const [members, invitations] = await Promise.all([
      db.rpc("list_organization_members", { p_organization_id: organizationId }),
      db.rpc("list_organization_invitations", { p_organization_id: organizationId })
    ]);
    if (members.error || invitations.error) throw new Error("Organization users could not be loaded.");
    return NextResponse.json({ members: members.data, invitations: invitations.data }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}
export async function POST(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const { db, organizationId } = await requireOrganizationId((await context.params).id, true);
    const input = inviteOrganizationMember.parse(await request.json());
    const token = randomBytes(32).toString("hex");
    const { error } = await db.rpc("create_organization_invite", {
      p_organization_id: organizationId, p_email: usernameAuthEmail(input.username), p_role: input.role, p_token_hash: hashKey(token)
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ invitationUrl: `${appUrl()}/invite/${token}` }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}
export async function PATCH(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const { db, organizationId } = await requireOrganizationId((await context.params).id, true);
    const input = z.object({ user_id: z.uuid(), role: organizationRole }).parse(await request.json());
    const { error } = await db.rpc("manage_organization_member", {
      p_organization_id: organizationId, p_user_id: input.user_id, p_role: input.role
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (error) { return routeError(error); }
}
export async function DELETE(request: Request, context: Context) {
  try {
    requireSameOrigin(request);
    const { db, organizationId } = await requireOrganizationId((await context.params).id, true);
    const input = z.object({ user_id: z.uuid() }).parse(await request.json());
    const { error } = await db.rpc("manage_organization_member", {
      p_organization_id: organizationId, p_user_id: input.user_id, p_role: null
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (error) { return routeError(error); }
}
