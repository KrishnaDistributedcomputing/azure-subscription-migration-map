import { describe, expect, it } from "vitest";
import { canEditOrganization, canManageOrganization, organizationPath, organizationSlug, safeAuthNext } from "../src/lib/organizations";

describe("organization permissions and navigation", () => {
  it.each(["owner", "admin", "member", "viewer"] as const)("defines the %s permissions explicitly", role => {
    expect(canManageOrganization(role)).toBe(["owner", "admin"].includes(role));
    expect(canEditOrganization(role)).toBe(role !== "viewer");
  });
  it("uses validated organization-specific paths", () => {
    expect(organizationPath("acme-studio")).toBe("/org/acme-studio");
    for (const slug of ["a", "Acme", "../admin", "a/b", "-acme", "acme-", "a".repeat(64)]) {
      expect(organizationSlug.safeParse(slug).success).toBe(false);
    }
  });
  it.each(["https://evil.example", "//evil.example", "/org/acme?next=//evil", "/org/acme/../admin", "/api/keys", undefined])("rejects unsafe auth destinations %s", path => {
    expect(safeAuthNext(path)).toBe("/organizations");
  });
  it.each(["/org/acme", "/invite/" + "a".repeat(64), "/platform", "/reset-password", "/organizations"])("preserves allowed auth destinations %s", path => {
    expect(safeAuthNext(path)).toBe(path);
  });
});
