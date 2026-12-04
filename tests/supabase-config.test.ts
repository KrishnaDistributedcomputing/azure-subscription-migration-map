import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  browser: vi.fn(), server: vi.fn(), admin: vi.fn(),
  getUser: vi.fn(async () => ({ data: { user: null }, error: null }))
}));
vi.mock("server-only", () => ({}));
vi.mock("@supabase/ssr", () => ({
  createBrowserClient: mocks.browser,
  createServerClient: mocks.server
}));
vi.mock("@supabase/supabase-js", () => ({ createClient: mocks.admin }));
vi.mock("next/headers", () => ({ cookies: async () => ({ getAll: () => [], set: vi.fn() }) }));
import { browserDatabase, hasDatabase, publicDatabaseKey } from "../src/lib/supabase";
import { adminDatabase, serverDatabase } from "../src/lib/server";
import { proxy } from "../src/proxy";
import { NextRequest } from "next/server";

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
  for (const name of ["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SECRET_KEY", "SUPABASE_SERVICE_ROLE_KEY"]) vi.stubEnv(name, "");
  mocks.server.mockReturnValue({ auth: { getUser: mocks.getUser } });
});
afterEach(() => vi.unstubAllEnvs());

describe("Supabase modern and legacy key configuration", () => {
  it("requires both a project URL and public key", () => {
    expect(hasDatabase()).toBe(false);
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "test-publishable");
    expect(hasDatabase()).toBe(true);
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    expect(hasDatabase()).toBe(false);
    expect(() => browserDatabase()).toThrow("publishable key");
  });
  it.each(["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "NEXT_PUBLIC_SUPABASE_ANON_KEY"])("uses %s consistently for browser, SSR, and session refresh", async name => {
    vi.stubEnv(name, "test-public-key");
    vi.stubEnv("SUPABASE_SECRET_KEY", "test-server-only-key");
    browserDatabase();
    await serverDatabase();
    await proxy(new NextRequest("https://crm.example.com"));
    expect(mocks.browser).toHaveBeenCalledWith("https://example.supabase.co", "test-public-key");
    expect(mocks.server).toHaveBeenCalledTimes(2);
    for (const call of mocks.server.mock.calls) expect(call[1]).toBe("test-public-key");
    expect(mocks.admin).not.toHaveBeenCalled();
  });
  it("prefers a populated publishable key without breaking blank-template legacy configuration", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test-legacy-public");
    expect(publicDatabaseKey()).toBe("test-legacy-public");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "test-modern-public");
    expect(publicDatabaseKey()).toBe("test-modern-public");
  });
  it.each(["SUPABASE_SECRET_KEY", "SUPABASE_SERVICE_ROLE_KEY"])("uses %s only in the server administration client", name => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "test-public");
    vi.stubEnv(name, "test-private");
    adminDatabase();
    expect(mocks.admin).toHaveBeenCalledWith("https://example.supabase.co", "test-private", {
      auth: { autoRefreshToken: false, persistSession: false }
    });
    expect(mocks.browser).not.toHaveBeenCalled();
  });
  it("prefers the new server secret and fails explicitly when no administrative key is configured", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "test-public");
    expect(() => adminDatabase()).toThrow("SUPABASE_SECRET_KEY");
    expect(mocks.admin).not.toHaveBeenCalled();
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-legacy-secret");
    vi.stubEnv("SUPABASE_SECRET_KEY", "test-modern-secret");
    adminDatabase();
    expect(mocks.admin.mock.calls[0][1]).toBe("test-modern-secret");
  });
});
