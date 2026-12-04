import "server-only";
import { z } from "zod";
import { AccessError, serverDatabase } from "./server";
import { canManageOrganization, organizationRole } from "./organizations";

export async function requireOrganizationId(organizationId: string, manage = false) {
  if (!z.uuid().safeParse(organizationId).success) throw new AccessError("A valid organization is required.", 400);
  const db = await serverDatabase();
  const { data: { user }, error: authError } = await db.auth.getUser();
  if (authError || !user) throw new AccessError("Sign in to access this organization.", 401);
  const { data, error } = await db.from("organization_memberships").select("role")
    .eq("organization_id", organizationId).eq("user_id", user.id).maybeSingle();
  if (error) throw new AccessError("Organization access could not be checked. Apply migration 003 and retry.", 503);
  if (!data) throw new AccessError("You do not have access to this organization.", 403);
  const role = organizationRole.parse(data.role);
  if (manage && !canManageOrganization(role)) throw new AccessError("Organization administrator access is required.", 403);
  return { db, user, role, organizationId };
}

export function requireOrganization(request: Request, manage = false) {
  return requireOrganizationId(request.headers.get("x-organization-id") ?? "", manage);
}

export function isPlatformAdmin(userId: string) {
  return (process.env.PLATFORM_ADMIN_USER_IDS ?? "").split(",").map(value => value.trim()).filter(Boolean).includes(userId);
}

export async function requirePlatformAdmin() {
  const db = await serverDatabase();
  const { data: { user }, error } = await db.auth.getUser();
  if (error || !user) throw new AccessError("Sign in to provision organizations.", 401);
  if (!user.email_confirmed_at || !isPlatformAdmin(user.id)) throw new AccessError("Platform administrator access is required.", 403);
  return user;
}
