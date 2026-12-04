import "server-only";
import { z } from "zod";
import { appUrl } from "./server";

export const providerSchema = z.enum(["instagram", "tiktok"]);
export type Provider = z.infer<typeof providerSchema>;
export const tokenSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().optional(),
  expires_in: z.number().positive()
});
export type PlatformToken = z.infer<typeof tokenSchema>;

function credentials(provider: Provider) {
  const id = provider === "instagram" ? process.env.INSTAGRAM_APP_ID : process.env.TIKTOK_CLIENT_KEY;
  const secret = provider === "instagram" ? process.env.INSTAGRAM_APP_SECRET : process.env.TIKTOK_CLIENT_SECRET;
  if (!id || !secret) throw new Error(`${provider === "instagram" ? "Instagram" : "TikTok"} developer credentials are not configured. See the deployment guide.`);
  return { id, secret };
}

export function callbackUrl(provider: Provider) {
  return `${appUrl()}/api/connect/${provider}/callback`;
}

export function authorizationUrl(provider: Provider, state: string) {
  const { id } = credentials(provider);
  const url = new URL(provider === "instagram" ? "https://www.instagram.com/oauth/authorize" : "https://www.tiktok.com/v2/auth/authorize/");
  url.search = new URLSearchParams({
    [provider === "instagram" ? "client_id" : "client_key"]: id,
    response_type: "code",
    scope: provider === "instagram" ? "instagram_business_basic" : "user.info.basic",
    redirect_uri: callbackUrl(provider),
    state
  }).toString();
  return url.toString();
}

async function providerJson(url: string | URL, init?: RequestInit): Promise<unknown> {
  const response = await fetch(url, { ...init, cache: "no-store", signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`The platform request failed (HTTP ${response.status}). Check app approval, permissions, and reconnect.`);
  const data: unknown = await response.json();
  const error = z.object({ error: z.unknown().optional() }).parse(data).error;
  if (typeof error === "string" || (error && typeof error === "object" && "code" in error && error.code !== "ok")) {
    throw new Error("The platform rejected this request. Check app permissions or reconnect the account.");
  }
  return data;
}

export async function exchangeCode(provider: Provider, code: string): Promise<PlatformToken> {
  const { id, secret } = credentials(provider);
  if (provider === "tiktok") {
    return tokenSchema.parse(await providerJson("https://open.tiktokapis.com/v2/oauth/token/", {
      method: "POST",
      body: new URLSearchParams({
        client_key: id, client_secret: secret, code,
        grant_type: "authorization_code", redirect_uri: callbackUrl(provider)
      })
    }));
  }
  const shortResponse = await providerJson("https://api.instagram.com/oauth/access_token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: id, client_secret: secret, code,
      grant_type: "authorization_code", redirect_uri: callbackUrl(provider)
    })
  });
  const shortSchema = z.object({ access_token: z.string() });
  const short = z.union([shortSchema, z.object({ data: z.array(shortSchema).min(1) }).transform(v => v.data[0])]).parse(shortResponse);
  const url = new URL("https://graph.instagram.com/access_token");
  url.search = new URLSearchParams({
    grant_type: "ig_exchange_token", client_secret: secret, access_token: short.access_token
  }).toString();
  return tokenSchema.parse(await providerJson(url));
}

export async function fetchProfile(provider: Provider, accessToken: string) {
  if (provider === "instagram") {
    const url = new URL("https://graph.instagram.com/v26.0/me");
    url.searchParams.set("fields", "user_id,username");
    const response = await providerJson(url, { headers: { Authorization: `Bearer ${accessToken}` } });
    const profile = z.object({ user_id: z.union([z.string(), z.number()]), username: z.string() }).parse(response);
    return { id: String(profile.user_id), name: profile.username };
  }
  const response = await providerJson("https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name", {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  const profile = z.object({ data: z.object({ user: z.object({ open_id: z.string(), display_name: z.string() }) }) }).parse(response);
  return { id: profile.data.user.open_id, name: profile.data.user.display_name };
}

export async function refreshToken(provider: Provider, token: PlatformToken) {
  if (provider === "instagram") {
    const url = new URL("https://graph.instagram.com/refresh_access_token");
    url.search = new URLSearchParams({ grant_type: "ig_refresh_token", access_token: token.access_token }).toString();
    return tokenSchema.parse(await providerJson(url));
  }
  const { id, secret } = credentials(provider);
  if (!token.refresh_token) throw new Error("No refresh token is stored. Reconnect your TikTok account.");
  return tokenSchema.parse(await providerJson("https://open.tiktokapis.com/v2/oauth/token/", {
    method: "POST",
    body: new URLSearchParams({
      client_key: id, client_secret: secret,
      grant_type: "refresh_token", refresh_token: token.refresh_token
    })
  }));
}
