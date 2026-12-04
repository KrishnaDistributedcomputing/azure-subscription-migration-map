import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/server", () => ({ appUrl: () => "https://crm.example.com" }));
import { authorizationUrl, exchangeCode, fetchProfile, refreshToken } from "../src/lib/providers";

const request = vi.fn<typeof fetch>();
beforeEach(() => {
  vi.stubGlobal("fetch", request);
  process.env.INSTAGRAM_APP_ID = "test-instagram-id";
  process.env.INSTAGRAM_APP_SECRET = "test-instagram-secret";
  process.env.TIKTOK_CLIENT_KEY = "test-tiktok-key";
  process.env.TIKTOK_CLIENT_SECRET = "test-tiktok-secret";
});
afterEach(() => { request.mockReset(); vi.unstubAllGlobals(); });
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

describe("official platform adapters", () => {
  it("requests only the account identity scopes with state and exact callback", () => {
    const instagram = new URL(authorizationUrl("instagram", "random-state"));
    expect(instagram.origin).toBe("https://www.instagram.com");
    expect(instagram.searchParams.get("scope")).toBe("instagram_business_basic");
    expect(instagram.searchParams.get("state")).toBe("random-state");
    expect(instagram.searchParams.get("redirect_uri")).toBe("https://crm.example.com/api/connect/instagram/callback");
    const tiktok = new URL(authorizationUrl("tiktok", "another-state"));
    expect(tiktok.searchParams.get("client_key")).toBe("test-tiktok-key");
    expect(tiktok.searchParams.get("scope")).toBe("user.info.basic");
  });
  it("exchanges TikTok codes using form encoding and server-side credentials", async () => {
    request.mockResolvedValueOnce(json({ access_token: "test-access", refresh_token: "test-refresh", expires_in: 86400 }));
    expect((await exchangeCode("tiktok", "test-code")).refresh_token).toBe("test-refresh");
    expect(request.mock.calls[0][0]).toBe("https://open.tiktokapis.com/v2/oauth/token/");
    const body = request.mock.calls[0][1]?.body;
    expect(body).toBeInstanceOf(URLSearchParams);
    expect(String(body)).toContain("grant_type=authorization_code");
    expect(String(body)).toContain("client_secret=test-tiktok-secret");
  });
  it("exchanges Instagram short-lived tokens for long-lived tokens", async () => {
    request.mockResolvedValueOnce(json({ data: [{ access_token: "short-token", user_id: "123" }] }));
    request.mockResolvedValueOnce(json({ access_token: "long-token", expires_in: 5184000 }));
    expect((await exchangeCode("instagram", "test-code")).access_token).toBe("long-token");
    const url = new URL(String(request.mock.calls[1][0]));
    expect(url.origin).toBe("https://graph.instagram.com");
    expect(url.searchParams.get("grant_type")).toBe("ig_exchange_token");
  });
  it("verifies the authorized account instead of inventing platform data", async () => {
    request.mockResolvedValueOnce(json({ data: { user: { open_id: "tt-123", display_name: "Our Brand" } }, error: { code: "ok" } }));
    expect(await fetchProfile("tiktok", "test-token")).toEqual({ id: "tt-123", name: "Our Brand" });
    expect(request.mock.calls[0][1]?.headers).toEqual({ Authorization: "Bearer test-token" });
    request.mockResolvedValueOnce(json({ user_id: "ig-123", username: "ourbrand" }));
    expect(await fetchProfile("instagram", "test-token")).toEqual({ id: "ig-123", name: "ourbrand" });
  });
  it("surfaces API errors without exposing raw response content", async () => {
    request.mockResolvedValueOnce(json({ error: { code: "access_token_invalid", message: "private-details" } }));
    await expect(fetchProfile("tiktok", "expired")).rejects.toThrow("platform rejected");
    request.mockResolvedValueOnce(json({ private: "details" }, 429));
    await expect(fetchProfile("instagram", "limited")).rejects.toThrow("HTTP 429");
  });
  it("fails explicitly for missing app credentials or missing refresh tokens", async () => {
    delete process.env.TIKTOK_CLIENT_SECRET;
    expect(() => authorizationUrl("tiktok", "state")).toThrow("not configured");
    process.env.TIKTOK_CLIENT_SECRET = "test-tiktok-secret";
    await expect(refreshToken("tiktok", { access_token: "a", expires_in: 1 })).rejects.toThrow("No refresh token");
  });
});
