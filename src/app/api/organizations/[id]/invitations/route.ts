import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSameOrigin, routeError } from "@/lib/server";
import { requireOrganizationId } from "@/lib/tenancy";

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    requireSameOrigin(request);
    const { db, organizationId } = await requireOrganizationId((await context.params).id, true);
    const { id } = z.object({ id: z.uuid() }).parse(await request.json());
    const { error } = await db.rpc("revoke_organization_invite", { p_organization_id: organizationId, p_invitation_id: id });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (error) { return routeError(error); }
}
