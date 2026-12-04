import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const getUser = vi.fn();
  const single = vi.fn();
  const upsert = vi.fn(() => ({ select: () => ({ single }) }));
  const requireSameOrigin = vi.fn();
  return { getUser, single, upsert, requireSameOrigin };
});
vi.mock("@/lib/server", () => ({
  requireSameOrigin: mocks.requireSameOrigin,
  serverDatabase: async () => ({
    auth: { getUser: mocks.getUser },
    from: () => ({ upsert: mocks.upsert })
  }),
  routeError: (error: Error) => Response.json({ error: error.message }, { status: 400 })
}));
import { PUT } from "../src/app/api/preferences/route";
const preferences = { country_code: "GB", currency: "GBP", locale: "en-GB", timezone: "Europe/London" };
const request = (body: unknown) => new Request("https://crm.example.com/api/preferences", {
  method: "PUT", headers: { origin: "https://crm.example.com" }, body: JSON.stringify(body)
});
beforeEach(() => {
  vi.clearAllMocks();
  mocks.getUser.mockResolvedValue({ data: { user: { id: "authenticated-owner" } }, error: null });
  mocks.single.mockResolvedValue({ data: preferences, error: null });
});
describe("regional preference persistence", () => {
  it("binds saved settings to the authenticated user, not supplied ownership", async () => {
    const response = await PUT(request({ ...preferences, owner_id: "other-user" }));
    expect(response.status).toBe(200);
    expect(mocks.upsert.mock.calls[0]).toEqual([
      { ...preferences, owner_id: "authenticated-owner" }, { onConflict: "owner_id" }
    ]);
    expect(await response.json()).toEqual({ preferences });
  });
  it("requires authentication and validates country, currency, and timezone", async () => {
    mocks.getUser.mockResolvedValueOnce({ data: { user: null }, error: null });
    expect((await PUT(request(preferences))).status).toBe(401);
    for (const patch of [{ country_code: "ZZ" }, { currency: "ZZZ" }, { timezone: "invalid" }]) {
      expect((await PUT(request({ ...preferences, ...patch }))).status).toBe(400);
    }
    expect(mocks.upsert).not.toHaveBeenCalled();
  });
  it("does not claim persistence if the database is unavailable", async () => {
    mocks.single.mockResolvedValueOnce({ data: null, error: { message: "missing migration" } });
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const response = await PUT(request(preferences));
      expect(response.status).toBe(503);
      expect(await response.json()).toEqual({ error: expect.stringContaining("migration 002") });
      expect(log).toHaveBeenCalled();
    } finally { log.mockRestore(); }
  });
});
