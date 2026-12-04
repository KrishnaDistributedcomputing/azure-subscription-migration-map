import { describe, expect, it } from "vitest";
import { accountCredentials, accountLabel, funUsernameBases, suggestAdminUsername, suggestUsername, username, usernameAuthEmail } from "../src/lib/accounts";

describe("local username accounts", () => {
  it.each([
    ["Acme Studio", "acme_studio"],
    ["Café & Co.", "cafe_co"],
    ["  NORTH-WEST / PARTNERS  ", "north_west_partners"]
  ])("bases professional administrator suggestions on %s", (name, prefix) => {
    expect(suggestAdminUsername({ name, slug: "unused" })).toMatch(new RegExp(`^${prefix}_admin_[0-9]{6}$`));
  });
  it("keeps long and international organization administrator names valid", () => {
    const long = suggestAdminUsername({ name: "A".repeat(100), slug: "unused" });
    expect(long).toMatch(/^a{19}_admin_[0-9]{6}$/);
    expect(long.length).toBe(32);
    expect(username.safeParse(long).success).toBe(true);
    const international = suggestAdminUsername({ name: "日本のチーム", slug: "workspace-abcdef123456" });
    expect(international).toMatch(/^workspace_abcdef123_admin_[0-9]{6}$/);
    expect(username.safeParse(international).success).toBe(true);
    expect(() => suggestAdminUsername({ name: "!!!", slug: "" })).toThrow(/organization name/);
  });
  it("generates valid usernames using only curated family-friendly names and numeric suffixes", () => {
    for (const base of funUsernameBases) expect(username.safeParse(`${base}_999999`).success).toBe(true);
    const suggestions = new Set<string>();
    for (let index = 0; index < 1000; index++) {
      const suggestion = suggestUsername();
      expect(username.safeParse(suggestion).success).toBe(true);
      expect(funUsernameBases.some(base => new RegExp(`^${base}_[0-9]{6}$`).test(suggestion))).toBe(true);
      suggestions.add(suggestion);
    }
    expect(suggestions.size).toBeGreaterThan(900);
  });
  it("normalizes usernames and uses a non-deliverable internal Auth identifier", () => {
    expect(username.parse(" Alex_User ")).toBe("alex_user");
    expect(usernameAuthEmail(" Alex_User ")).toBe("alex_user@accounts.socialdesk.invalid");
    expect(accountLabel({ app_metadata: { username: "alex_user" }, email: "internal" })).toBe("alex_user");
  });
  it.each(["ab", "a".repeat(33), "user@example.com", "a/b", "-user", "user name", "équipe"])("rejects invalid username %s", value => {
    expect(username.safeParse(value).success).toBe(false);
  });
  it("requires strong-length passwords without trimming or changing them", () => {
    expect(accountCredentials.safeParse({ username: "alex", password: "short" }).success).toBe(false);
    const password = "  Long Password 2026  ";
    expect(accountCredentials.parse({ username: "alex", password }).password).toBe(password);
    expect(accountCredentials.safeParse({ username: "alex", password: "x".repeat(129) }).success).toBe(false);
    expect(accountCredentials.safeParse({ username: "alex", password: "é".repeat(36) }).success).toBe(true);
    expect(accountCredentials.safeParse({ username: "alex", password: "é".repeat(37) }).success).toBe(false);
  });
});
