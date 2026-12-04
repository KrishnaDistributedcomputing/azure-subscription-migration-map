import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const lookup = vi.fn();
  const save = vi.fn();
  const upsert = vi.fn(() => ({ select: save }));
  const from = vi.fn((table: string) => table === "lead_keys"
    ? { select: () => ({ eq: () => ({ maybeSingle: lookup }) }) }
    : { upsert });
  return { lookup, save, upsert, from };
});
vi.mock("@/lib/server", () => ({ adminDatabase: () => ({ from: mocks.from }) }));
import { POST } from "../src/app/api/integrations/leads/route";

const key = "sd_" + "a".repeat(64);
const lead = { external_id: "source-1", name: "Consenting Lead", platform: "instagram", value: 100, next_follow_up: null };
function request(body: unknown, authorization: string | null = `Bearer ${key}`) {
  return new Request("https://crm.example.com/api/integrations/leads", {
    method: "POST",
    headers: authorization ? { authorization } : {},
    body: typeof body === "string" ? body : JSON.stringify(body)
  });
}
beforeEach(() => {
  vi.clearAllMocks();
  mocks.lookup.mockResolvedValue({ data: { owner_id: "trusted-owner", organization_id: "trusted-organization" }, error: null });
  mocks.save.mockResolvedValue({ data: [{ id: "new-lead" }], error: null });
});

describe("lead ingestion boundary", () => {
  it("rejects requests without a well-formed bearer key before database access", async () => {
    expect((await POST(request({ leads: [lead] }, null))).status).toBe(401);
    expect((await POST(request({ leads: [lead] }, "Bearer fake"))).status).toBe(401);
    expect(mocks.from).not.toHaveBeenCalled();
  });
  it("rejects malformed, oversized, and invalid payloads", async () => {
    expect((await POST(request("{"))).status).toBe(400);
    expect((await POST(request("x".repeat(65537)))).status).toBe(413);
    expect((await POST(request({ leads: [] }))).status).toBe(400);
    expect(mocks.from).not.toHaveBeenCalled();
  });
  it("rejects revoked keys", async () => {
    mocks.lookup.mockResolvedValueOnce({ data: null, error: null });
    expect((await POST(request({ leads: [lead] }))).status).toBe(401);
    expect(mocks.upsert).not.toHaveBeenCalled();
  });
  it("assigns ownership from the key and ignores caller-supplied pipeline state", async () => {
    const response = await POST(request({ leads: [{ ...lead, owner_id: "attacker", organization_id: "other-customer", stage: "won" }] }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ received: 1, created: 1, duplicates: 0 });
    expect(mocks.upsert.mock.calls[0]).toEqual([
      [expect.objectContaining({ owner_id: "trusted-owner", organization_id: "trusted-organization", stage: "new", external_id: "source-1" })],
      { onConflict: "organization_id,platform,external_id", ignoreDuplicates: true }
    ]);
  });
  it("reports duplicates as ignored rather than new records", async () => {
    mocks.save.mockResolvedValueOnce({ data: [], error: null });
    const response = await POST(request({ leads: [lead] }));
    expect(await response.json()).toEqual({ received: 1, created: 0, duplicates: 1 });
  });
});
