import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { adminDatabase, requireSameOrigin, routeError } from "@/lib/server";
import { requireOrganization } from "@/lib/tenancy";
import { authorizationUrl, providerSchema } from "@/lib/providers";
import { encryptToken } from "@/lib/crypto";

export async function POST(request: Request, context: { params: Promise<{ provider: string }> }) {
  try {
    requireSameOrigin(request);
    const provider = providerSchema.parse((await context.params).provider);
    const { user, organizationId } = await requireOrganization(request, true);
    adminDatabase();
    encryptToken("configuration-check");
    const state = randomBytes(32).toString("hex");
    const url = authorizationUrl(provider, state);
    const jar = await cookies();
    jar.set(`sd_oauth_${provider}`, JSON.stringify({ state, user: user.id, organization: organizationId }), {
      httpOnly: true, secure: process.env.NODE_ENV === "production",
      sameSite: "lax", path: `/api/connect/${provider}/callback`, maxAge: 600
    });
    return NextResponse.json({ url });
  } catch (error) { return routeError(error); }
}
