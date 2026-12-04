import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const getUser = vi.fn();
  const maybeSingle = vi.fn();
  const rpc = vi.fn();
  const eq = vi.fn();
  const chain = { eq, maybeSingle };
  eq.mockReturnValue(chain);
  const from = vi.fn(() => ({ select: () => chain }));
  const adminDatabase = vi.fn(() => ({ rpc }));
  return { getUser, maybeSingle, rpc, eq, from, adminDatabase };
});
vi.mock("server-only", () => ({}));
vi.mock("@/lib/server", () => {
  class AccessError extends Error { constructor(message: string, public status: number) { super(message); } }
  return {
    AccessError,
    serverDatabase: async () => ({ auth: { getUser: mocks.getUser }, from: mocks.from, rpc: mocks.rpc }),
    adminDatabase: mocks.adminDatabase,
    appUrl: () => "https://crm.example.com",
    requireSameOrigin: (request: Request) => { if (request.headers.get("origin") !== "https://crm.example.com") throw new Error("Invalid origin."); },
    routeError: (error: Error) => Response.json({ error: error.message }, { status: error instanceof AccessError ? error.status : 400 })
  };
});
import { requireOrganizationId } from "../src/lib/tenancy";
import { GET, POST, PATCH, DELETE } from "../src/app/api/organizations/[id]/route";
import { POST as provision, PATCH as renew } from "../src/app/api/platform/organizations/route";
import { POST as createOwn } from "../src/app/api/organizations/route";
import { POST as createDemo } from "../src/app/api/organizations/demo/route";
import { POST as keyCreate, DELETE as keyRevoke } from "../src/app/api/keys/route";
import { POST as connect } from "../src/app/api/connect/[provider]/route";
import { POST as verify, DELETE as disconnect } from "../src/app/api/connections/[id]/route";
import { POST as accept } from "../src/app/api/invitations/accept/route";
import { DELETE as revokeInvite } from "../src/app/api/organizations/[id]/invitations/route";

const organization = "20000000-0000-4000-8000-000000000001";
const userId = "20000000-0000-4000-8000-000000000002";
const target = "20000000-0000-4000-8000-000000000003";
const context = { params: Promise.resolve({ id: organization }) };
function request(body: unknown = {}, origin = "https://crm.example.com") {
  return new Request("https://crm.example.com/api/organizations", {
    method: "POST", headers: { origin, "x-organization-id": organization }, body: JSON.stringify(body)
  });
}
beforeEach(() => {
  vi.clearAllMocks();
  mocks.getUser.mockResolvedValue({ data: { user: { id: userId, email: "admin@example.com", email_confirmed_at: "2026-10-30T00:00:00Z" } }, error: null });
  mocks.maybeSingle.mockResolvedValue({ data: { role: "admin" }, error: null });
  mocks.rpc.mockResolvedValue({ data: [], error: null });
  vi.stubEnv("PLATFORM_ADMIN_USER_IDS", "");
});
afterEach(() => vi.unstubAllEnvs());

describe("organization API authorization boundaries", () => {
  it("opens a demo bound to the authenticated caller, never a supplied target organization", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: [{ id: organization, name: "SocialDesk Demo", slug: "demo-123" }], error: null });
    const response = await createDemo(request({ organization_id: target, user_id: target }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ id: organization, name: "SocialDesk Demo", slug: "demo-123" });
    expect(mocks.rpc).toHaveBeenCalledWith("create_demo_workspace");
    expect(mocks.adminDatabase).not.toHaveBeenCalled();
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
  it("denies unauthenticated, inactive and cross-origin demo requests before database creation", async () => {
    mocks.getUser.mockResolvedValueOnce({ data: { user: null }, error: null });
    expect((await createDemo(request())).status).toBe(401);
    mocks.getUser.mockResolvedValueOnce({ data: { user: { id: userId } }, error: null });
    expect((await createDemo(request())).status).toBe(403);
    expect((await createDemo(request({}, "https://evil.example"))).status).toBe(400);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
  it("surfaces failed or empty demo creation instead of claiming success", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { message: "RPC unavailable" } });
    expect((await createDemo(request())).status).toBe(503);
    expect((await createDemo(request())).status).toBe(400);
  });
  it("creates a signed-in user's workspace from a name without an admin key or client-supplied ownership", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: [{ id: organization, name: "My team", slug: "my-team-123" }], error: null });
    const response = await createOwn(request({ name: " My team ", user_id: target, role: "admin", slug: "spoofed" }));
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ id: organization, name: "My team", slug: "my-team-123" });
    expect(mocks.rpc).toHaveBeenCalledWith("create_owned_organization", { p_name: "My team" });
    expect(mocks.adminDatabase).not.toHaveBeenCalled();
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
  it("rejects anonymous, inactive, cross-origin and invalid-name organization creation", async () => {
    mocks.getUser.mockResolvedValueOnce({ data: { user: null }, error: null });
    expect((await createOwn(request({ name: "Team" }))).status).toBe(401);
    mocks.getUser.mockResolvedValueOnce({ data: { user: { id: userId } }, error: null });
    expect((await createOwn(request({ name: "Team" }))).status).toBe(403);
    expect((await createOwn(request({ name: "Team" }, "https://evil.example"))).status).toBe(400);
    expect((await createOwn(request({ name: "  " }))).status).toBe(400);
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
  it("surfaces organization creation failures without a success response", async () => {
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { message: "RPC unavailable" } });
    expect((await createOwn(request({ name: "Team" }))).status).toBe(503);
    expect((await createOwn(request({ name: "Team" }))).status).toBe(400);
  });
  it("fails closed for missing membership, invalid organization, expired sessions, and lookup failures", async () => {
    await expect(requireOrganizationId("not-a-uuid")).rejects.toMatchObject({ status: 400 });
    mocks.getUser.mockResolvedValueOnce({ data: { user: null }, error: null });
    await expect(requireOrganizationId(organization)).rejects.toMatchObject({ status: 401 });
    mocks.maybeSingle.mockResolvedValueOnce({ data: null, error: null });
    await expect(requireOrganizationId(organization)).rejects.toMatchObject({ status: 403 });
    mocks.maybeSingle.mockResolvedValueOnce({ data: null, error: { message: "offline" } });
    await expect(requireOrganizationId(organization)).rejects.toMatchObject({ status: 503 });
    expect(mocks.eq).toHaveBeenCalledWith("organization_id", organization);
    expect(mocks.eq).toHaveBeenCalledWith("user_id", userId);
  });
  it.each(["viewer", "member"])("denies %s management across users, invites, keys, and connections", async role => {
    mocks.maybeSingle.mockResolvedValue({ data: { role }, error: null });
    const results = await Promise.all([
      GET(request(), context), POST(request({ email: "new@example.com", role: "admin" }), context),
      PATCH(request({ user_id: target, role: "owner" }), context), DELETE(request({ user_id: target }), context),
      revokeInvite(request({ id: target }), context), keyCreate(request({ label: "forged" })), keyRevoke(request({ id: target })),
      connect(request(), { params: Promise.resolve({ provider: "instagram" }) }),
      verify(request(), { params: Promise.resolve({ id: target }) }),
      disconnect(request(), { params: Promise.resolve({ id: target }) })
    ]);
    expect(results.map(response => response.status)).toEqual(Array(10).fill(403));
    expect(mocks.rpc).not.toHaveBeenCalled();
    expect(mocks.adminDatabase).not.toHaveBeenCalled();
  });
  it("checks origin before all membership mutations", async () => {
    const results = await Promise.all([
      POST(request({}, "https://evil.example"), context), PATCH(request({}, "https://evil.example"), context),
      DELETE(request({}, "https://evil.example"), context), keyCreate(request({}, "https://evil.example")),
      revokeInvite(request({}, "https://evil.example"), context), accept(request({}, "https://evil.example"))
    ]);
    expect(results.every(response => response.status === 400)).toBe(true);
    expect(mocks.getUser).not.toHaveBeenCalled();
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
  it("binds member mutations to the authorized organization instead of supplied ownership", async () => {
    const response = await PATCH(request({ user_id: target, role: "viewer", organization_id: target, actor: target }), context);
    expect(response.status).toBe(200);
    expect(mocks.rpc).toHaveBeenCalledWith("manage_organization_member", { p_organization_id: organization, p_user_id: target, p_role: "viewer" });
    expect((await DELETE(request({ user_id: target }), context)).status).toBe(200);
    expect(mocks.rpc).toHaveBeenCalledWith("manage_organization_member", { p_organization_id: organization, p_user_id: target, p_role: null });
  });
  it("creates hashed, organization-bound invitations without returning stored hashes", async () => {
    const response = await POST(request({ username: "New_User", role: "member", organization_id: target }), context);
    expect(response.status).toBe(201);
    const result = await response.json();
    expect(result.invitationUrl).toMatch(/^https:\/\/crm\.example\.com\/invite\/[a-f0-9]{64}$/);
    const token = result.invitationUrl.split("/").pop();
    expect(mocks.rpc).toHaveBeenCalledWith("create_organization_invite", expect.objectContaining({ p_organization_id: organization, p_email: "new_user@accounts.socialdesk.invalid", p_role: "member" }));
    const args = mocks.rpc.mock.calls[0][1];
    expect(args.p_token_hash).toMatch(/^[a-f0-9]{64}$/);
    expect(args.p_token_hash).not.toBe(token);
    expect(response.headers.get("cache-control")).toBe("no-store");
    mocks.rpc.mockResolvedValueOnce({ data: null, error: { message: "You cannot invite users with this role." } });
    expect((await POST(request({ username: "new_user", role: "owner" }), context)).status).toBe(400);
  });
  it("binds key creation and revocation to organization-scoped database permission checks", async () => {
    expect((await keyCreate(request({ label: "Form", organization_id: target }))).status).toBe(200);
    expect(mocks.rpc).toHaveBeenCalledWith("create_organization_key", expect.objectContaining({ p_organization_id: organization, p_label: "Form" }));
    expect((await keyRevoke(request({ id: target }))).status).toBe(200);
    expect(mocks.rpc).toHaveBeenCalledWith("revoke_organization_key", { p_organization_id: organization, p_key_id: target });
  });
  it("requires a verified, server-allowlisted platform administrator to provision or renew organizations", async () => {
    const input = { name: "Acme", slug: "acme", username: "acme_owner" };
    expect((await provision(request(input))).status).toBe(403);
    expect((await renew(request({ id: organization, username: input.username }))).status).toBe(403);
    expect(mocks.adminDatabase).not.toHaveBeenCalled();
    vi.stubEnv("PLATFORM_ADMIN_USER_IDS", userId);
    mocks.getUser.mockResolvedValueOnce({ data: { user: { id: userId, email_confirmed_at: null } }, error: null });
    expect((await provision(request(input))).status).toBe(403);
    mocks.rpc.mockResolvedValueOnce({ data: organization, error: null });
    expect((await provision(request({ ...input, actor: target }))).status).toBe(201);
    expect(mocks.rpc).toHaveBeenCalledWith("provision_organization", expect.objectContaining({ p_actor: userId, p_slug: "acme" }));
  });
  it("requires a session to accept invitations and uses only the hashed token for acceptance", async () => {
    mocks.getUser.mockResolvedValueOnce({ data: { user: null }, error: null });
    expect((await accept(request({ token: "a".repeat(64) }))).status).toBe(401);
    expect(mocks.rpc).not.toHaveBeenCalled();
    mocks.rpc.mockResolvedValueOnce({ data: "acme", error: null });
    const response = await accept(request({ token: "a".repeat(64), role: "owner", organization_id: target }));
    expect(await response.json()).toEqual({ path: "/org/acme" });
    expect(mocks.rpc).toHaveBeenCalledWith("accept_organization_invite", { p_token_hash: expect.stringMatching(/^[a-f0-9]{64}$/) });
  });
});
