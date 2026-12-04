import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  requireOrganizationId: vi.fn(), requirePlatformAdmin: vi.fn(), createUser: vi.fn(),
  updateUserById: vi.fn(), rpc: vi.fn(), userRpc: vi.fn(), adminDatabase: vi.fn()
}));
vi.mock("@/lib/tenancy", () => ({ requireOrganizationId: mocks.requireOrganizationId, requirePlatformAdmin: mocks.requirePlatformAdmin }));
vi.mock("@/lib/server", () => {
  class AccessError extends Error { constructor(message: string, public status: number) { super(message); } }
  return {
    AccessError, adminDatabase: mocks.adminDatabase, appUrl: () => "https://crm.example.com",
    requireSameOrigin: (request: Request) => { if (request.headers.get("origin") !== "https://crm.example.com") throw new Error("Invalid origin."); },
    routeError: (error: Error) => Response.json({ error: error.message }, { status: error instanceof AccessError ? error.status : 400 })
  };
});
import { POST, PATCH } from "../src/app/api/accounts/route";
import { AccessError } from "../src/lib/server";

const organizationId = "20000000-0000-4000-8000-000000000001";
const userId = "20000000-0000-4000-8000-000000000002";
const credentials = { username: "New_User", password: "ExamplePassword-OnlyForTests" };
const request = (body: unknown, origin = "https://crm.example.com") => new Request("https://crm.example.com/api/accounts", {
  method: "POST", headers: { origin }, body: JSON.stringify(body)
});
beforeEach(() => {
  vi.resetAllMocks();
  mocks.adminDatabase.mockReturnValue({ auth: { admin: { createUser: mocks.createUser, updateUserById: mocks.updateUserById } }, rpc: mocks.rpc });
  mocks.requirePlatformAdmin.mockResolvedValue({ id: userId });
  mocks.requireOrganizationId.mockResolvedValue({ organizationId, role: "admin", db: { rpc: mocks.userRpc } });
  mocks.createUser.mockResolvedValue({ data: { user: { id: userId } }, error: null });
  mocks.updateUserById.mockResolvedValue({ data: {}, error: null });
  mocks.rpc.mockResolvedValue({ data: userId, error: null });
  mocks.userRpc.mockResolvedValue({ data: userId, error: null });
});
describe("administrator-managed username credentials", () => {
  it("creates a confirmed local account through the password-hashing Auth service, never returning its password", async () => {
    const response = await POST(request({ ...credentials, app_metadata: { role: "platform_admin" } }));
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ username: "new_user" });
    expect(mocks.requirePlatformAdmin).toHaveBeenCalledOnce();
    expect(mocks.createUser).toHaveBeenCalledWith({
      email: "new_user@accounts.socialdesk.invalid", password: credentials.password, email_confirm: true,
      app_metadata: { auth_method: "local_username", username: "new_user" }
    });
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
  it("binds organization invitations to live authorization and keeps passwords out of database RPC arguments", async () => {
    const response = await POST(request({ ...credentials, organization_id: organizationId, role: "member" }));
    expect(response.status).toBe(201);
    expect(mocks.requireOrganizationId).toHaveBeenCalledWith(organizationId, true);
    expect(mocks.requirePlatformAdmin).not.toHaveBeenCalled();
    const args = mocks.userRpc.mock.calls[0][1];
    expect(args).toMatchObject({ p_organization_id: organizationId, p_email: "new_user@accounts.socialdesk.invalid", p_role: "member" });
    expect(JSON.stringify(args)).not.toContain(credentials.password);
    expect((await response.json()).invitationUrl).toMatch(/\/invite\/[a-f0-9]{64}$/);
  });
  it("blocks unauthorized creation, owner escalation, and cross-origin requests before touching credentials", async () => {
    mocks.requirePlatformAdmin.mockRejectedValue(new AccessError("Denied", 403));
    expect((await POST(request(credentials))).status).toBe(403);
    expect((await POST(request({ ...credentials, organization_id: organizationId, role: "owner" }))).status).toBe(403);
    expect((await POST(request(credentials, "https://evil.example"))).status).toBe(400);
    expect(mocks.createUser).not.toHaveBeenCalled();
  });
  it("rejects weak passwords and incomplete organization role assignments", async () => {
    for (const body of [{ ...credentials, password: "short" }, { ...credentials, role: "owner" }, { ...credentials, organization_id: organizationId }]) {
      expect((await POST(request(body))).status).toBe(400);
    }
    expect(mocks.createUser).not.toHaveBeenCalled();
  });
  it("reports creation and partial invitation failures explicitly", async () => {
    mocks.createUser.mockResolvedValueOnce({ data: { user: null }, error: { message: "duplicate" } });
    expect((await POST(request(credentials))).status).toBe(400);
    mocks.userRpc.mockResolvedValueOnce({ data: null, error: { message: "offboarded" } });
    const response = await POST(request({ ...credentials, organization_id: organizationId, role: "member" }));
    expect(response.status).toBe(400);
    expect((await response.json()).error).toContain("account was created");
  });
  it("restricts global password recovery to platform administrators, not organization administrators", async () => {
    mocks.requirePlatformAdmin.mockRejectedValueOnce(new AccessError("Denied", 403));
    expect((await PATCH(request(credentials))).status).toBe(403);
    expect(mocks.updateUserById).not.toHaveBeenCalled();
    expect((await PATCH(request(credentials))).status).toBe(200);
    expect(mocks.rpc).toHaveBeenCalledWith("local_account_id", { p_username: "new_user" });
    expect(mocks.updateUserById).toHaveBeenCalledWith(userId, { password: credentials.password });
    mocks.rpc.mockResolvedValueOnce({ data: null, error: null });
    expect((await PATCH(request(credentials))).status).toBe(404);
  });
});
