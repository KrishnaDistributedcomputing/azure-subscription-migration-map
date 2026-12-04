import { NextResponse } from "next/server";
import { preferencesSchema } from "@/lib/regions";
import { requireSameOrigin, routeError, serverDatabase } from "@/lib/server";

export async function PUT(request: Request) {
  try {
    requireSameOrigin(request);
    const db = await serverDatabase();
    const { data: { user }, error: authError } = await db.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: "Sign in to save your regional preferences." }, { status: 401 });
    const parsed = preferencesSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    const { data, error } = await db.from("account_preferences").upsert({
      ...parsed.data, owner_id: user.id
    }, { onConflict: "owner_id" }).select("*").single();
    if (error) {
      console.error("[SocialDesk preferences]", error.message);
      return NextResponse.json({ error: "Preferences could not be saved. Check that database migration 002 has been applied." }, { status: 503 });
    }
    return NextResponse.json({ preferences: preferencesSchema.parse(data) });
  } catch (error) { return routeError(error); }
}
