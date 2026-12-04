import { NextResponse } from "next/server";
import { appUrl, serverDatabase } from "@/lib/server";
import { safeAuthNext } from "@/lib/organizations";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = safeAuthNext(url.searchParams.get("next"));
  if (code) {
    const db = await serverDatabase();
    const { error } = await db.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${appUrl()}${next}`);
    console.error("[SocialDesk auth]", error.message);
  }
  return NextResponse.redirect(`${appUrl()}/login?error=callback&next=${encodeURIComponent(next)}`);
}
