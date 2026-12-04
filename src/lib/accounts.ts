import { z } from "zod";

export const usernameHint = "Use 3 to 32 letters (a-z), digits, underscores, or hyphens, starting with a letter or digit. No spaces, dots, or email addresses.";
export const username = z.string().trim().toLowerCase().regex(
  /^[a-z0-9][a-z0-9_-]{2,31}$/,
  usernameHint
);
export const accountPassword = z.string().min(12, "Use at least 12 characters.").max(128)
  .refine(value => new TextEncoder().encode(value).length <= 72, "Use at most 72 UTF-8 bytes for the password.");
export const accountCredentials = z.object({ username, password: accountPassword });

export const funUsernameBases = [
  "yoda_yogurt", "chewie_cookie", "r2_teatime", "ewok_waffle", "grogu_giggles",
  "leia_latte", "luke_lemonade", "obi_wan_banana", "porg_pancake", "wicket_waffles",
  "dobby_doodles", "luna_lantern", "hedwig_honey", "hagrid_hugs", "ron_rainbow",
  "harry_hotcocoa", "hermione_hops", "neville_noodle", "niffler_nibbles", "fawkes_fudge"
] as const;

export function suggestUsername() {
  const random = crypto.getRandomValues(new Uint32Array(2));
  const base = funUsernameBases[random[0] % funUsernameBases.length];
  const suffix = String(random[1] % 1_000_000).padStart(6, "0");
  return username.parse(`${base}_${suffix}`);
}

export function suggestAdminUsername(organization: { name: string; slug: string }) {
  const normalize = (value: string) => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  const base = (normalize(organization.name) || normalize(organization.slug)).slice(0, 19).replace(/_+$/g, "");
  if (!base) throw new Error("An organization name or workspace URL is required for an administrator username.");
  const random = crypto.getRandomValues(new Uint32Array(1));
  const suffix = String(random[0] % 1_000_000).padStart(6, "0");
  return username.parse(`${base}_admin_${suffix}`);
}

export function usernameAuthEmail(value: string) {
  return `${username.parse(value)}@accounts.socialdesk.invalid`;
}

export function accountLabel(user: { app_metadata?: Record<string, unknown>; email?: string }) {
  const parsed = username.safeParse(user.app_metadata?.username);
  return parsed.success ? parsed.data : user.email ?? "Legacy account";
}
