import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { beforeAll, afterAll, describe, expect, it } from "vitest";

let db: PGlite;
const owner = "10000000-0000-4000-8000-000000000001";
const admin = "10000000-0000-4000-8000-000000000002";
const member = "10000000-0000-4000-8000-000000000003";
const viewer = "10000000-0000-4000-8000-000000000004";
const outsider = "10000000-0000-4000-8000-000000000005";
const unverified = "10000000-0000-4000-8000-000000000006";
const invitee = "10000000-0000-4000-8000-000000000007";
const creator = "10000000-0000-4000-8000-000000000008";
const demoOwner = "10000000-0000-4000-8000-000000000009";
const secondDemoOwner = "10000000-0000-4000-8000-000000000010";
const hash = (n: number) => n.toString(16).padStart(64, "0");

async function asUser<T = Record<string, unknown>>(user: string, sql: string) {
  await db.exec(`set role authenticated; set request.jwt.claim.sub = '${user}';`);
  try { return await db.query<T>(sql); }
  finally { await db.exec("reset role;"); }
}
beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth;
    create table auth.users(id uuid primary key, email text, email_confirmed_at timestamptz);
    create function auth.uid() returns uuid language sql stable as $$
      select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
    $$;
    grant usage on schema public,auth to anon,authenticated,service_role;
    grant execute on function auth.uid() to anon,authenticated,service_role;
    alter default privileges in schema public grant all on tables to anon,authenticated,service_role;
    insert into auth.users values
      ('${owner}','owner@example.com',now()),('${admin}','admin@example.com',now()),
      ('${member}','member@example.com',now()),('${viewer}','viewer@example.com',now()),
      ('${outsider}','outsider@example.com',now()),('${unverified}','unverified@example.com',null),
      ('${invitee}','invitee@example.com',now()),('${creator}','creator@example.com',now()),
      ('${demoOwner}','demo@example.invalid',now()),('${secondDemoOwner}','demo2@example.invalid',now());
  `);
  for (const migration of ["001_socialdesk.sql", "002_global_preferences.sql"]) {
    await db.exec(await readFile(new URL(`../supabase/migrations/${migration}`, import.meta.url), "utf8"));
  }
  await db.exec(`insert into public.leads(owner_id,name,platform,value) values
    ('${owner}','Legacy lead','manual',123.45),('${outsider}','Other customer','manual',500);`);
  await db.exec(await readFile(new URL("../supabase/migrations/003_organizations.sql", import.meta.url), "utf8"));
  await db.exec(await readFile(new URL("../supabase/migrations/005_self_service_organizations.sql", import.meta.url), "utf8"));
  await db.exec(await readFile(new URL("../supabase/migrations/006_demo_workspace.sql", import.meta.url), "utf8"));
  await db.exec(`insert into public.organization_memberships(organization_id,user_id,role) values
    ('${owner}','${admin}','admin'),('${owner}','${member}','member'),('${owner}','${viewer}','viewer');`);
});
afterAll(async () => { await db?.close(); });

describe("organization isolation and database-enforced roles", () => {
  it("seeds an isolated, editable demo with every stage, platform and supported currency", async () => {
    const demo = (await asUser<{ id: string }>(demoOwner, "select * from public.create_demo_workspace()")).rows[0];
    expect((await asUser(demoOwner, `select is_demo from public.organizations where id='${demo.id}'`)).rows).toEqual([{ is_demo: true }]);
    const leads = (await asUser<{ stage: string; platform: string; currency: string; notes: string; email: string; next_follow_up: string | null }>(demoOwner, "select * from public.leads")).rows;
    expect(leads).toHaveLength(24);
    expect(new Set(leads.map(l => l.stage)).size).toBe(6);
    expect((await asUser(demoOwner, "select distinct stage from public.leads where created_at >= now() - interval '30 days'")).rows).toHaveLength(6);
    expect(new Set(leads.map(l => l.platform)).size).toBe(3);
    expect([...new Set(leads.map(l => l.currency))].sort()).toEqual(["AUD", "CAD", "GBP", "IDR", "LKR", "MYR", "SGD", "USD"]);
    expect(leads.every(l => l.notes.startsWith("[SAMPLE - FICTIONAL]") && l.email.endsWith("@example.invalid"))).toBe(true);
    expect(leads.filter(l => l.next_follow_up)).toHaveLength(16);
    expect((await asUser(demoOwner, "select role from public.organization_memberships")).rows).toEqual([{ role: "owner" }]);
    expect((await asUser(outsider, `select id from public.leads where organization_id='${demo.id}'`)).rows).toEqual([]);
    expect((await asUser(demoOwner, `select id from public.leads where organization_id='${owner}'`)).rows).toEqual([]);
    await asUser(demoOwner, `update public.leads set notes='My demo edit' where organization_id='${demo.id}'`);
    const reopened = (await asUser<{ id: string }>(demoOwner, "select * from public.create_demo_workspace()")).rows[0];
    expect(reopened.id).toBe(demo.id);
    expect((await asUser(demoOwner, "select notes from public.leads")).rows).toEqual(Array(24).fill({ notes: "My demo edit" }));
    const other = (await asUser<{ id: string }>(secondDemoOwner, "select * from public.create_demo_workspace()")).rows[0];
    expect(other.id).not.toBe(demo.id);
    expect((await asUser(secondDemoOwner, `select id from public.leads where organization_id='${demo.id}'`)).rows).toEqual([]);
    for (const table of ["social_connections", "social_credentials", "lead_keys", "organization_invitations", "account_preferences"]) {
      expect((await db.query(`select count(*)::int as count from public.${table}`)).rows).toEqual([{ count: 0 }]);
    }
    expect((await asUser(demoOwner, `select action from public.organization_audit_events where organization_id='${demo.id}' order by action`)).rows)
      .toEqual([{ action: "organization.created" }, { action: "organization.demo_seeded" }]);
  });
  it("denies inactive/anonymous demos and private registry access, including removed memberships", async () => {
    await expect(asUser("", "select * from public.create_demo_workspace()")).rejects.toThrow(/active account/);
    await expect(asUser(unverified, "select * from public.create_demo_workspace()")).rejects.toThrow(/active account/);
    await expect(asUser(demoOwner, "select * from public.demo_workspaces")).rejects.toThrow(/permission denied/);
    expect((await db.query("select has_function_privilege('anon','public.create_demo_workspace()','execute') as allowed")).rows).toEqual([{ allowed: false }]);
    const demo = (await asUser<{ id: string }>(secondDemoOwner, "select * from public.create_demo_workspace()")).rows[0];
    await db.exec(`delete from public.organization_memberships where organization_id='${demo.id}'`);
    await expect(asUser(secondDemoOwner, "select * from public.create_demo_workspace()")).rejects.toThrow(/access was removed/);
  });
  it("rolls back all demo changes when sample creation fails", async () => {
    await db.exec("alter table public.organization_audit_events add constraint reject_demo_seed check(action <> 'organization.demo_seeded') not valid");
    try {
      await expect(asUser(creator, "select * from public.create_demo_workspace()")).rejects.toThrow(/reject_demo_seed/);
      expect((await db.query(`select * from public.demo_workspaces where user_id='${creator}'`)).rows).toEqual([]);
      expect((await db.query(`select * from public.leads where owner_id='${creator}'`)).rows).toEqual([]);
      expect((await db.query(`select * from public.organization_memberships where user_id='${creator}'`)).rows).toEqual([]);
    } finally { await db.exec("alter table public.organization_audit_events drop constraint reject_demo_seed"); }
  });
  it("creates immediately owned, audited, isolated organizations with generated URLs", async () => {
    const first = (await asUser<{ id: string; name: string; slug: string }>(creator, "select * from public.create_owned_organization('  My Café Team  ')")).rows[0];
    expect(first.name).toBe("My Café Team");
    expect(first.slug).toMatch(/^my-caf-team-[a-f0-9]{32}$/);
    expect((await asUser(creator, `select role from public.organization_memberships where organization_id='${first.id}'`)).rows).toEqual([{ role: "owner" }]);
    expect((await asUser(creator, `select action,actor_id from public.organization_audit_events where organization_id='${first.id}'`)).rows).toEqual([{ action: "organization.created", actor_id: creator }]);
    expect((await asUser(outsider, `select id from public.organizations where id='${first.id}'`)).rows).toEqual([]);
    expect((await asUser(creator, `select id from public.organizations where id='${owner}'`)).rows).toEqual([]);
    const second = (await asUser<{ slug: string }>(creator, "select * from public.create_owned_organization('My Café Team')")).rows[0];
    expect(second.slug).not.toBe(first.slug);
    expect((await asUser<{ slug: string }>(creator, "select * from public.create_owned_organization('日本のチーム')")).rows[0].slug).toMatch(/^workspace-[a-f0-9]{32}$/);
  });
  it("denies inactive or missing identities, invalid names and direct membership writes", async () => {
    await expect(asUser("", "select * from public.create_owned_organization('Team')")).rejects.toThrow(/active account/);
    await expect(asUser(unverified, "select * from public.create_owned_organization('Team')")).rejects.toThrow(/active account/);
    await expect(asUser(creator, "select * from public.create_owned_organization('   ')")).rejects.toThrow(/between 1 and 100/);
    await expect(asUser(creator, `insert into public.organization_memberships values('${owner}','${creator}','owner',now())`)).rejects.toThrow(/permission denied/);
    expect((await db.query("select has_function_privilege('anon','public.create_owned_organization(text)','execute') as allowed")).rows).toEqual([{ allowed: false }]);
  });
  it("rolls back organization and owner creation if audit recording fails", async () => {
    await db.exec("alter table public.organization_audit_events add constraint reject_test_creation check(action <> 'organization.created') not valid");
    try {
      await expect(asUser(creator, "select * from public.create_owned_organization('Rollback test')")).rejects.toThrow(/reject_test_creation/);
      expect((await db.query("select id from public.organizations where name='Rollback test'")).rows).toEqual([]);
    } finally { await db.exec("alter table public.organization_audit_events drop constraint reject_test_creation"); }
  });
  it("backfills existing CRM data into separate private organizations", async () => {
    expect((await asUser<{ name: string; currency: string }>(owner, "select name,currency from public.leads")).rows)
      .toEqual([{ name: "Legacy lead", currency: "USD" }]);
    expect((await asUser<{ role: string }>(owner, "select role from public.organization_memberships")).rows).toEqual([{ role: "owner" }]);
    expect((await asUser<{ name: string }>(outsider, "select name from public.leads")).rows).toEqual([{ name: "Other customer" }]);
  });
  it("allows shared organization editing but denies cross-tenant access and spoofed creates", async () => {
    await asUser(member, `update public.leads set notes='Shared team update' where organization_id='${owner}'`);
    expect((await asUser(owner, "select notes from public.leads")).rows[0].notes).toBe("Shared team update");
    expect((await asUser(outsider, `update public.leads set notes='attack' where organization_id='${owner}' returning id`)).rows).toEqual([]);
    await expect(asUser(member, `insert into public.leads(organization_id,owner_id,name,platform)
      values('${outsider}','${member}','Spoofed','manual')`)).rejects.toThrow(/row-level security/);
    await expect(asUser(member, `insert into public.leads(organization_id,owner_id,name,platform)
      values('${owner}','${owner}','Spoofed creator','manual')`)).rejects.toThrow(/row-level security/);
  });
  it("enforces read-only viewers and immutable organization/creator identities", async () => {
    expect((await asUser(viewer, "select id from public.leads")).rows).toHaveLength(1);
    expect((await asUser(viewer, "update public.leads set name='attack' returning id")).rows).toEqual([]);
    expect((await asUser(viewer, "delete from public.leads returning id")).rows).toEqual([]);
    await expect(asUser(viewer, `insert into public.leads(organization_id,owner_id,name,platform)
      values('${owner}','${viewer}','No write','manual')`)).rejects.toThrow(/row-level security/);
    await expect(asUser(owner, `update public.leads set organization_id='${outsider}'`)).rejects.toThrow(/organization and creator/);
    await expect(asUser(owner, `update public.leads set owner_id='${member}'`)).rejects.toThrow(/organization and creator/);
  });
  it("blocks direct role escalation and private member/invite disclosure", async () => {
    await expect(asUser(member, "update public.organization_memberships set role='owner'")).rejects.toThrow(/permission denied/);
    await expect(asUser(member, `select * from public.list_organization_members('${owner}')`)).rejects.toThrow(/administrator/);
    await expect(asUser(outsider, `select * from public.list_organization_invitations('${owner}')`)).rejects.toThrow(/administrator/);
    await expect(asUser(owner, "select token_hash from public.organization_invitations")).rejects.toThrow(/permission denied/);
    expect((await asUser(admin, `select * from public.list_organization_members('${owner}')`)).rows).toHaveLength(4);
  });
  it("prevents admin promotion to owner and removal/demotion of the last owner", async () => {
    await expect(asUser(admin, `select public.manage_organization_member('${owner}','${admin}','owner')`)).rejects.toThrow(/cannot change/);
    await expect(asUser(admin, `select public.manage_organization_member('${owner}','${owner}',null)`)).rejects.toThrow(/cannot change/);
    await expect(asUser(owner, `select public.manage_organization_member('${owner}','${owner}','admin')`)).rejects.toThrow(/last owner/);
    await expect(asUser(owner, `select public.manage_organization_member('${owner}','${owner}',null)`)).rejects.toThrow(/last owner/);
  });
  it("accepts only email-matched, verified, unexpired, unrevoked, single-use invitations", async () => {
    await asUser(admin, `select public.create_organization_invite('${owner}','invitee@example.com','member','${hash(1)}')`);
    await expect(asUser(outsider, `select public.accept_organization_invite('${hash(1)}')`)).rejects.toThrow(/different email/);
    await asUser(admin, `select public.create_organization_invite('${owner}','unverified@example.com','viewer','${hash(2)}')`);
    await expect(asUser(unverified, `select public.accept_organization_invite('${hash(2)}')`)).rejects.toThrow(/Verify your email/);
    expect((await asUser(invitee, `select public.accept_organization_invite('${hash(1)}') as slug`)).rows[0].slug)
      .toBe(`workspace-${owner.replaceAll("-", "")}`);
    await expect(asUser(invitee, `select public.accept_organization_invite('${hash(1)}')`)).rejects.toThrow(/used/);
    await asUser(admin, `select public.create_organization_invite('${owner}','outsider@example.com','viewer','${hash(3)}')`);
    await db.exec(`update public.organization_invitations set expires_at=now()-interval '1 second' where token_hash='${hash(3)}'`);
    await expect(asUser(outsider, `select public.accept_organization_invite('${hash(3)}')`)).rejects.toThrow(/expired/);
    const result = await asUser<{ id: string }>(admin, `select public.create_organization_invite('${owner}','outsider@example.com','viewer','${hash(4)}') as id`);
    await asUser(admin, `select public.revoke_organization_invite('${owner}','${result.rows[0].id}')`);
    await expect(asUser(outsider, `select public.accept_organization_invite('${hash(4)}')`)).rejects.toThrow(/revoked/);
  });
  it("supports different roles for one account across organizations without mixing data", async () => {
    await db.exec(`insert into public.organization_memberships(organization_id,user_id,role) values('${outsider}','${member}','viewer')`);
    expect((await asUser(member, "select id from public.leads")).rows).toHaveLength(2);
    expect((await asUser(member, `update public.leads set notes='blocked' where organization_id='${outsider}' returning id`)).rows).toEqual([]);
    await asUser(admin, `select public.manage_organization_member('${owner}','${member}',null)`);
    expect((await asUser(member, `select id from public.leads where organization_id='${owner}'`)).rows).toEqual([]);
    await db.exec(`insert into public.organization_memberships(organization_id,user_id,role) values('${owner}','${member}','member')`);
  });
  it("protects integrations and enforces the five-key limit across creators in an organization", async () => {
    await expect(asUser(member, `select public.create_organization_key('${owner}','forged','${hash(20)}')`)).rejects.toThrow(/administrator/);
    await expect(asUser(outsider, `select public.create_organization_key('${owner}','forged','${hash(21)}')`)).rejects.toThrow(/administrator/);
    for (let i=0;i<5;i++) await asUser(i%2 ? admin : owner, `select public.create_organization_key('${owner}','key ${i}','${hash(30+i)}')`);
    await expect(asUser(admin, `select public.create_organization_key('${owner}','sixth','${hash(40)}')`)).rejects.toThrow(/maximum 5/);
    expect((await asUser(member, "select id,label from public.lead_keys")).rows).toEqual([]);
    expect((await asUser(outsider, "select id,label from public.lead_keys")).rows).toEqual([]);
    await expect(asUser(admin, "select token_hash from public.lead_keys")).rejects.toThrow(/permission denied/);
    const key = (await asUser<{ id: string }>(owner, "select id from public.lead_keys")).rows[0].id;
    await asUser(admin, `select public.revoke_organization_key('${owner}','${key}')`);
    expect((await asUser(owner, "select id from public.lead_keys")).rows).toHaveLength(4);
    const remaining = (await asUser<{ id: string }>(owner, "select id from public.lead_keys")).rows[0].id;
    await expect(asUser(outsider, `select public.revoke_organization_key('${outsider}','${remaining}')`)).rejects.toThrow(/could not be found/);
  });
  it("saves organization connections only for current administrators via service-only RPC", async () => {
    const sql = (actor: string) => `select public.save_social_connection('${owner}','${actor}','instagram','id','brand',now()+interval '60 days','encrypted')`;
    await expect(asUser(owner, sql(owner))).rejects.toThrow(/permission denied/);
    await db.exec("set role service_role;");
    try {
      await expect(db.exec(sql(viewer))).rejects.toThrow(/administrator/);
      await expect(db.exec(sql(outsider))).rejects.toThrow(/administrator/);
      await db.exec(sql(owner));
      await db.exec(sql(admin));
    } finally { await db.exec("reset role;"); }
    expect((await asUser(admin, "select account_name from public.social_connections")).rows).toEqual([{ account_name: "brand" }]);
    expect((await asUser(viewer, "select account_name from public.social_connections")).rows).toEqual([]);
    expect((await asUser(outsider, "select account_name from public.social_connections")).rows).toEqual([]);
    const connection = (await asUser<{ id: string }>(owner, "select id from public.social_connections")).rows[0].id;
    await expect(asUser(outsider, `select public.delete_organization_connection('${outsider}','${connection}')`)).rejects.toThrow(/could not be found/);
    await expect(asUser(owner, "select * from public.social_credentials")).rejects.toThrow(/permission denied/);
  });
  it("exposes only organization branding publicly and records management audit events", async () => {
    await db.exec("set role anon;");
    try {
      expect((await db.query(`select * from public.lookup_organization('workspace-${owner.replaceAll("-", "")}')`)).rows).toHaveLength(1);
      await expect(db.query("select * from public.organizations")).rejects.toThrow(/permission denied/);
      await expect(db.query("select * from public.organization_memberships")).rejects.toThrow(/permission denied/);
      await expect(db.query(`select public.provision_organization('Bad','bad-org','bad@example.com','${hash(90)}','${owner}')`)).rejects.toThrow(/permission denied/);
    } finally { await db.exec("reset role;"); }
    expect((await asUser(owner, "select action from public.organization_audit_events")).rows.length).toBeGreaterThan(0);
    expect((await asUser(viewer, "select action from public.organization_audit_events")).rows).toEqual([]);
  });
  it("allows identical external IDs in different organizations but deduplicates within one organization", async () => {
    await db.exec(`insert into public.leads(organization_id,owner_id,name,platform,external_id,stage) values
      ('${owner}','${owner}','Tenant one','tiktok','same-external-id','won'),
      ('${outsider}','${outsider}','Tenant two','tiktok','same-external-id','new');`);
    await db.exec(`insert into public.leads(organization_id,owner_id,name,platform,external_id) values
      ('${owner}','${admin}','Duplicate','tiktok','same-external-id')
      on conflict(organization_id,platform,external_id) do nothing;`);
    expect((await db.query("select name,stage from public.leads where external_id='same-external-id' order by name")).rows)
      .toEqual([{ name: "Tenant one", stage: "won" }, { name: "Tenant two", stage: "new" }]);
  });
  it("revokes replaced invitation links and reserves owner invitations for owners", async () => {
    await expect(asUser(admin, `select public.create_organization_invite('${owner}','outsider@example.com','owner','${hash(60)}')`)).rejects.toThrow(/cannot invite/);
    const invitation = await asUser<{ id: string }>(owner, `select public.create_organization_invite('${owner}','outsider@example.com','owner','${hash(61)}') as id`);
    await expect(asUser(admin, `select public.revoke_organization_invite('${owner}','${invitation.rows[0].id}')`)).rejects.toThrow(/cannot be revoked/);
    await expect(asUser(admin, `select public.create_organization_invite('${owner}','outsider@example.com','admin','${hash(62)}')`)).rejects.toThrow(/Only an owner/);
    await asUser(owner, `select public.create_organization_invite('${owner}','outsider@example.com','viewer','${hash(63)}')`);
    await expect(asUser(outsider, `select public.accept_organization_invite('${hash(61)}')`)).rejects.toThrow(/revoked/);
  });
  it("enforces role changes immediately, including service-backed connection saves", async () => {
    await asUser(admin, `select public.create_organization_invite('${owner}','outsider@example.com','admin','${hash(65)}')`);
    await asUser(owner, `select public.manage_organization_member('${owner}','${admin}','viewer')`);
    await expect(asUser(outsider, `select public.accept_organization_invite('${hash(65)}')`)).rejects.toThrow(/revoked/);
    await expect(asUser(admin, `select public.list_organization_members('${owner}')`)).rejects.toThrow(/administrator/);
    await db.exec("set role service_role;");
    try {
      await expect(db.exec(`select public.save_social_connection('${owner}','${admin}','instagram','id','brand',now()+interval '60 days','encrypted')`)).rejects.toThrow(/administrator/);
    } finally { await db.exec("reset role;"); }
    await asUser(owner, `select public.manage_organization_member('${owner}','${admin}','admin')`);
  });
  it("provisions initial owners atomically and supports renewal only before ownership is claimed", async () => {
    await db.exec("set role service_role;");
    let organizationId: string;
    try {
      const result = await db.query<{ id: string }>(`select public.provision_organization('Acme','acme','invitee@example.com','${hash(70)}','${owner}') as id`);
      organizationId = result.rows[0].id;
      await db.exec(`select public.renew_initial_owner_invite('${organizationId}','invitee@example.com','${hash(71)}','${owner}')`);
    } finally { await db.exec("reset role;"); }
    await expect(asUser(invitee, `select public.accept_organization_invite('${hash(70)}')`)).rejects.toThrow(/revoked/);
    expect((await asUser(invitee, `select public.accept_organization_invite('${hash(71)}') as slug`)).rows).toEqual([{ slug: "acme" }]);
    expect((await asUser(owner, `select * from public.organizations where id='${organizationId}'`)).rows).toEqual([]);
    await db.exec("set role service_role;");
    try {
      await expect(db.exec(`select public.renew_initial_owner_invite('${organizationId}','outsider@example.com','${hash(72)}','${owner}')`)).rejects.toThrow(/owner already exists/);
    } finally { await db.exec("reset role;"); }
  });
  it("allows ownership handoff only after another owner exists", async () => {
    await asUser(owner, `select public.manage_organization_member('${owner}','${admin}','owner')`);
    await asUser(owner, `select public.manage_organization_member('${owner}','${owner}','admin')`);
    await expect(asUser(owner, `select public.manage_organization_member('${owner}','${admin}','member')`)).rejects.toThrow(/cannot change/);
    await asUser(admin, `select public.manage_organization_member('${owner}','${owner}','owner')`);
    await asUser(owner, `select public.manage_organization_member('${owner}','${admin}','admin')`);
  });
});
