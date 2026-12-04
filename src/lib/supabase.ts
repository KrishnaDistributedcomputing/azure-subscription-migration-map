import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./models";

export function publicDatabaseKey() {
  return process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

export function hasDatabase() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && publicDatabaseKey());
}

export function browserDatabase() {
  if (!hasDatabase()) throw new Error("Supabase is not configured. Add the public URL and publishable key to your environment.");
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    publicDatabaseKey()!
  );
}
