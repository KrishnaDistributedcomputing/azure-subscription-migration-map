import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { accountCredentials, usernameAuthEmail } from "@/lib/accounts";
import { organizationRole } from "@/lib/organizations";
import { requireOrganizationId, requirePlatformAdmin } from "@/lib/tenancy";
import { AccessError, adminDatabase, appUrl, requireSameOrigin, routeError } from "@/lib/server";
import { hashKey } from "@/lib/crypto";

const createAccount = accountCredentials.extend({
  organization_id: z.uuid().optional(), role: organizationRole.optional()
}).refine(value => Boolean(value.organization_id) === Boolean(value.role), "Organization and role must be supplied together.");

export async function POST(request: Request) {
  try {
    requireSameOrigin(request);
    const input = createAccount.parse(await request.json());
    const organization = input.organization_id ? await requireOrganizationId(input.organization_id, true) : null;
    if (!organization) await requirePlatformAdmin();
    if (input.role === "owner" && organization?.role !== "owner") throw new AccessError("Only an owner can grant ownership.", 403);
    const admin = adminDatabase();
    const { data, error } = await admin.auth.admin.createUser({
      email: usernameAuthEmail(input.username), password: input.password, email_confirm: true,
      app_metadata: { auth_method: "local_username", username: input.username }
    });
    if (error || !data.user) throw new Error("The username is unavailable or account creation failed. Check migration 004 and server configuration.");
    let invitationUrl: string | undefined;
    if (organization && input.role) {
      const token = randomBytes(32).toString("hex");
      const invitation = await organization.db.rpc("create_organization_invite", {
        p_organization_id: organization.organizationId, p_email: usernameAuthEmail(input.username),
        p_role: input.role, p_token_hash: hashKey(token)
      });
      if (invitation.error) throw new Error("The account was created, but its organization invitation failed. Generate a new invitation for this username.");
      invitationUrl = `${appUrl()}/invite/${token}`;
    }
    return NextResponse.json({ username: input.username, invitationUrl }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}

export async function PATCH(request: Request) {
  try {
    requireSameOrigin(request);
    await requirePlatformAdmin();
    const input = accountCredentials.parse(await request.json());
    const admin = adminDatabase();
    const account = await admin.rpc("local_account_id", { p_username: input.username });
    if (account.error) throw new Error("Username lookup failed. Apply migration 004 and retry.");
    if (!account.data) throw new AccessError("This username does not exist.", 404);
    const { error } = await admin.auth.admin.updateUserById(account.data, { password: input.password });
    if (error) throw new Error("The password could not be reset.");
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) { return routeError(error); }
}
