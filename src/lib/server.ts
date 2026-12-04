import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { Database } from "./models";
import { hasDatabase, publicDatabaseKey } from "./supabase";
import { errorMessage } from "./errors";

export async function serverDatabase() {
  if (!hasDatabase()) throw new Error("Supabase is not configured.");
  const jar = await cookies();
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    publicDatabaseKey()!,
    {
      cookies: {
        getAll: () => jar.getAll(),
        setAll: (values) => values.forEach(({ name, value, options }) => jar.set(name, value, options))
      }
    }
  );
}

export function adminDatabase() {
  const secret = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!hasDatabase() || !secret) {
    throw new Error("Server administration is not configured. Add SUPABASE_SECRET_KEY to the server environment.");
  }
  return createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, secret, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
}

export function appUrl() {
  const raw = process.env.APP_URL;
  if (!raw) throw new Error("APP_URL is required for authentication and integrations.");
  const url = new URL(raw);
  if (url.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(url.hostname)) {
    throw new Error("APP_URL must use HTTPS outside localhost.");
  }
  return url.origin;
}

export function requireSameOrigin(request: Request) {
  if (request.headers.get("origin") !== appUrl()) {
    throw new Error("This action must be submitted from the application.");
  }
}

export function routeError(error: unknown, status = 400) {
  const message = errorMessage(error, "The request failed.");
  console.error("[SocialDesk]", message);
  return NextResponse.json({ error: message }, { status: error instanceof AccessError ? error.status : status });
}

export class AccessError extends Error {
  constructor(message: string, public readonly status: number) { super(message); }
}
