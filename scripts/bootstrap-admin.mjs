import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { readFile, writeFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";
import { accountCredentials, usernameAuthEmail } from "../src/lib/accounts.ts";

if (!process.stdin.isTTY) throw new Error("Run npm run bootstrap:admin in an interactive local terminal. Never pass passwords in command arguments.");
let hidden = false;
const output = new Writable({
  write(chunk, encoding, callback) {
    if (!hidden) process.stdout.write(chunk, encoding);
    callback();
  }
});
const prompt = createInterface({ input: process.stdin, output, terminal: true });
async function privateQuestion(label) {
  process.stdout.write(label);
  hidden = true;
  try { return await prompt.question(""); }
  finally { hidden = false; process.stdout.write("\n"); }
}

try {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error("Configure NEXT_PUBLIC_SUPABASE_URL in .env.local first.");
  const secret = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
    || await privateQuestion("Replacement Supabase server secret (hidden): ");
  const db = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
  const check = await db.auth.admin.listUsers({ page: 1, perPage: 1 });
  if (check.error) throw new Error("The server key could not be validated. No account or local settings were changed.");
  const name = await prompt.question("New platform administrator username: ");
  const password = await privateQuestion("Initial password (at least 12 characters, hidden): ");
  const confirm = await privateQuestion("Confirm password (hidden): ");
  if (password !== confirm) throw new Error("Passwords do not match. No account was created.");
  const input = accountCredentials.parse({ username: name, password });
  const result = await db.auth.admin.createUser({
    email: usernameAuthEmail(input.username), password: input.password, email_confirm: true,
    app_metadata: { auth_method: "local_username", username: input.username }
  });
  if (result.error || !result.data.user) throw new Error("Account creation failed. Check username availability and apply migration 004.");
  const id = result.data.user.id;
  console.log(`Created username ${input.username}, account UUID ${id}. No customer membership was granted.`);
  const administrators = [...new Set([...(process.env.PLATFORM_ADMIN_USER_IDS ?? "").split(",").map(value => value.trim()).filter(Boolean), id])];
  let environment = await readFile(".env.local", "utf8");
  for (const [key, value] of Object.entries({ SUPABASE_SECRET_KEY: secret, PLATFORM_ADMIN_USER_IDS: administrators.join(",") })) {
    const line = new RegExp(`^${key}=[^\\r\\n]*`, "m");
    environment = line.test(environment) ? environment.replace(line, () => `${key}=${value}`) : `${environment.trimEnd()}\n${key}=${value}\n`;
  }
  await writeFile(".env.local", environment, { mode: 0o600 });
  console.log("Saved the server key and administrator allowlist privately in .env.local. Restart the app.");
  console.log("For Vercel, configure these same server-only variables privately and redeploy. No email or SMTP is required.");
} finally {
  prompt.close();
}
