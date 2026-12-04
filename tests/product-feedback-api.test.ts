import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createHmac } from "node:crypto";

const mocks = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@/lib/server", () => {
  class AccessError extends Error { constructor(message: string, public status: number) { super(message); } }
  return {
    AccessError, serverDatabase: async () => ({ rpc: mocks.rpc }),
    requireSameOrigin: (request: Request) => { if (request.headers.get("origin") !== "https://crm.example.com") throw new AccessError("Invalid origin.", 400); },
    routeError: (error: Error) => Response.json({ error: error.message }, { status: error instanceof AccessError ? error.status : 400 })
  };
});
import { POST } from "../src/app/api/feedback/route";
const id = "40000000-0000-4000-8000-000000000001";
const input = { request_id: id, interest: "yes", amount: 25, currency: "USD", billing_period: "monthly", comments: "Useful planning", consent: true, website: "" };
function request(body = JSON.stringify(input), headers: Record<string, string> = {}) {
  return new Request("https://crm.example.com/api/feedback", { method: "POST", headers: { origin: "https://crm.example.com", "content-type": "application/json", "x-forwarded-for": "203.0.113.10", ...headers }, body });
}
beforeEach(() => { vi.clearAllMocks(); vi.stubEnv("FEEDBACK_SUBMISSION_SECRET", "a".repeat(64)); mocks.rpc.mockResolvedValue({ data: id, error: null }); });
afterEach(() => vi.unstubAllEnvs());
describe("public feedback API", () => {
  it("confirms durable RPC storage without authentication or returning private details", async () => {
    const response = await POST(request());
    expect(response.status).toBe(201); expect(await response.json()).toEqual({ id });
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(mocks.rpc).toHaveBeenCalledWith("submit_product_feedback", {
      p_token: "a".repeat(64), p_rate_key: createHmac("sha256", "a".repeat(64)).update("203.0.113.10").digest("hex"),
      p_request_id: id, p_interest: "yes", p_amount: 25, p_currency: "USD", p_billing_period: "monthly", p_comments: "Useful planning", p_consent: true
    });
  });
  it("rejects cross-origin, malformed, oversized, and wrong-format requests before storage", async () => {
    expect((await POST(request(undefined, { origin: "https://evil.example" }))).status).toBe(400);
    expect((await POST(request("not json"))).status).toBe(400);
    expect((await POST(request("x".repeat(16385)))).status).toBe(413);
    expect((await POST(request(undefined, { "content-type": "text/plain" }))).status).toBe(415);
    expect((await POST(request(JSON.stringify({ ...input, consent: false })))).status).toBe(400);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
  it("fails explicitly for missing private configuration or unverifiable source", async () => {
    vi.stubEnv("FEEDBACK_SUBMISSION_SECRET", "");
    expect((await POST(request())).status).toBe(503);
    vi.stubEnv("FEEDBACK_SUBMISSION_SECRET", "a".repeat(64));
    expect((await POST(request(undefined, { "x-forwarded-for": "" }))).status).toBe(503);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
  it.each(["a".repeat(64) + "\n", " " + "a".repeat(64), "A".repeat(64)])("rejects a malformed private configuration value without contacting storage", async value => {
    vi.stubEnv("FEEDBACK_SUBMISSION_SECRET", value);
    const response = await POST(request());
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: "Feedback collection is not configured yet. Please try again later." });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
  it("preserves rate-limit, duplicate, and storage failure outcomes", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { code: "P0001", message: "feedback_rate_limit" } });
    expect((await POST(request())).status).toBe(429);
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { code: "23505" } });
    expect((await POST(request())).status).toBe(409);
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      mocks.rpc.mockResolvedValueOnce({ data: null, error: { code: "PGRST202", message: "private internal details" } });
      const failed = await POST(request());
      expect(failed.status).toBe(503); expect(await failed.text()).not.toContain("private internal details");
      expect(log).toHaveBeenCalled();
    } finally { log.mockRestore(); }
    mocks.rpc.mockResolvedValueOnce({ data: null, error: null });
    expect((await POST(request())).status).toBe(503);
    mocks.rpc.mockResolvedValueOnce({ data: "invalid-id", error: null });
    expect((await POST(request())).status).toBe(503);
  });
});
