import { z } from "zod";
import { username } from "./accounts";

export const organizationRoles = ["owner", "admin", "member", "viewer"] as const;
export const organizationRole = z.enum(organizationRoles);
export type OrganizationRole = z.infer<typeof organizationRole>;
export type Organization = { id: string; name: string; slug: string; created_at: string; is_demo?: boolean };
export type OrganizationAccess = Pick<Organization, "id" | "name" | "slug" | "is_demo"> & { role: OrganizationRole };
export type OrganizationMember = { user_id: string; username: string; role: OrganizationRole; created_at: string };
export type OrganizationInvitation = {
  id: string; username: string; role: OrganizationRole; expires_at: string;
  accepted_at: string | null; revoked_at: string | null;
};
export const organizationSlug = z.string().regex(/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/, "Use 3 to 63 lowercase letters, digits, or hyphens, starting and ending with a letter or digit.");
export const createOrganization = z.object({
  name: z.string().trim().min(1, "Enter your organization name.").max(100)
});
export const provisionOrganization = createOrganization.extend({
  slug: organizationSlug,
  username
});
export const inviteOrganizationMember = z.object({
  username, role: organizationRole
});
export const invitationToken = z.string().regex(/^[a-f0-9]{64}$/);
export const canManageOrganization = (role: OrganizationRole) => role === "owner" || role === "admin";
export const canEditOrganization = (role: OrganizationRole) => role !== "viewer";
export const organizationPath = (slug: string) => `/org/${organizationSlug.parse(slug)}`;
export const previewOrganization: OrganizationAccess = {
  id: "preview", name: "Studio workspace", slug: "studio", role: "owner"
};

export function safeAuthNext(next: unknown) {
  if (typeof next !== "string") return "/organizations";
  if (["/organizations", "/platform", "/reset-password"].includes(next)) return next;
  if (/^\/invite\/[a-f0-9]{64}$/.test(next) || /^\/org\/[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(next)) return next;
  return "/organizations";
}
