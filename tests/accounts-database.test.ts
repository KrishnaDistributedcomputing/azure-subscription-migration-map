import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

let db: PGlite;
const owner = "30000000-0000-4000-8000-000000000001";
const invitee = "30000000-0000-4000-8000-000000000002";
const outsider = "30000000-0000-4000-8000-000000000003";
const account = (name: string) => `${name}@accounts.socialdesk.invalid`;
async function asUser(user: string, sql: string) {
  await db.exec(`set role authenticated; set request.jwt.claim.sub='${user}';`);
  try { return await db.query(sql); } finally { await db.exec("reset role"); }
}
beforeAll(async () => {
  db = new PGlite();
  await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create table auth.users(id uuid primary key,email text unique,email_confirmed_at timestamptz,
      raw_app_meta_data jsonb not null default '{}',raw_user_meta_data jsonb not null default '{}');
    create function auth.uid() returns uuid language sql stable as $$
      select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid; $$;
    grant usage on schema public,auth to anon,authenticated,service_role;
    alter default privileges in schema public grant all on tables to anon,authenticated,service_role;`);
  for (const migration of ["001_socialdesk.sql", "002_global_preferences.sql", "003_organizations.sql"]) {
    await db.exec(await readFile(new URL(`../supabase/migrations/${migration}`, import.meta.url), "utf8"));
  }
  await db.exec(`insert into auth.users(id,email,email_confirmed_at) values
      ('30000000-0000-4000-8000-000000000004','legacy@example.com',now());
    insert into public.organizations(id,name,slug) values
      ('30000000-0000-4000-8000-000000000004','Legacy team','legacy-team');
    insert into public.organization_invitations(organization_id,email,role,token_hash,created_by) values
      ('30000000-0000-4000-8000-000000000004','legacy@example.com','owner','${"a".repeat(64)}','30000000-0000-4000-8000-000000000004');`);
  await db.exec(await readFile(new URL("../supabase/migrations/004_local_username_accounts.sql", import.meta.url), "utf8"));
  for (const [id, name] of [[owner, "owner_user"], [invitee, "invited_user"], [outsider, "other_user"]]) {
    await db.query("insert into auth.users(id,email,email_confirmed_at,raw_app_meta_data) values($1,$2,now(),$3)", [
      id, account(name), { auth_method: "local_username", username: name }
    ]);
  }
  await db.exec(`insert into public.organizations(id,name,slug) values('${owner}','Local team','local-team');
    insert into public.organization_memberships values('${owner}','${owner}','owner',now());`);
});
afterAll(async () => { await db?.close(); });
describe("username account database boundaries", () => {
  it("preserves legacy accounts while revoking pending email-only invitations during migration", async () => {
    expect((await db.query("select id from auth.users where email='legacy@example.com'")).rows).toHaveLength(1);
    expect((await db.query("select revoked_at is not null as revoked from public.organization_invitations where email='legacy@example.com'")).rows).toEqual([{ revoked: true }]);
  });
  it("prevents self-signup and untrusted user metadata from claiming reserved username identifiers", async () => {
    await expect(db.query("insert into auth.users(id,email,raw_user_meta_data) values(gen_random_uuid(),$1,$2)",
      [account("forged_user"), { auth_method: "local_username", username: "forged_user" }])).rejects.toThrow(/administrator/);
    await expect(db.query("insert into auth.users(id,email,raw_app_meta_data) values(gen_random_uuid(),$1,$2)",
      [account("forged_user"), { auth_method: "local_username", username: "other_name" }])).rejects.toThrow(/administrator/);
  });
  it("enforces username uniqueness and immutable user-facing login identifiers", async () => {
    await expect(db.query("insert into auth.users(id,email,raw_app_meta_data) values(gen_random_uuid(),$1,$2)",
      [account("owner_user"), { auth_method: "local_username", username: "owner_user" }])).rejects.toThrow(/unique/);
    await expect(db.exec(`update auth.users set email='different@example.com' where id='${owner}'`)).rejects.toThrow(/administrator/);
  });
  it("keeps global account lookup service-only and lists usernames instead of technical identifiers", async () => {
    await expect(asUser(owner, "select public.local_account_id('owner_user')")).rejects.toThrow(/permission denied/);
    await expect(asUser(owner, "select * from public.local_accounts")).rejects.toThrow(/permission denied/);
    await expect(asUser(owner, `insert into public.local_accounts values('${owner}','forged_name')`)).rejects.toThrow(/permission denied/);
    expect((await db.query("select public.local_account_id('owner_user') as id")).rows).toEqual([{ id: owner }]);
    const members = await asUser(owner, `select * from public.list_organization_members('${owner}')`);
    expect(members.rows[0]).toMatchObject({ user_id: owner, username: "owner_user", role: "owner" });
    await expect(asUser(outsider, `select * from public.list_organization_members('${owner}')`)).rejects.toThrow(/administrator/);
  });
  it("synchronizes the private username registry with Auth updates and deletion", async () => {
    const id = "30000000-0000-4000-8000-000000000005";
    await db.query("insert into auth.users(id,email,raw_app_meta_data) values($1,$2,$3)",
      [id, account("lifecycle_user"), { auth_method: "local_username", username: "lifecycle_user" }]);
    await db.query("update auth.users set email=$1,raw_app_meta_data=$2 where id=$3",
      [account("renamed_user"), { auth_method: "local_username", username: "renamed_user" }, id]);
    expect((await db.query("select public.local_account_id('RENAMED_USER') as id")).rows).toEqual([{ id }]);
    expect((await db.query("select public.local_account_id('lifecycle_user') as id")).rows).toEqual([{ id: null }]);
    await db.query("delete from auth.users where id=$1", [id]);
    expect((await db.query("select public.local_account_id('renamed_user') as id")).rows).toEqual([{ id: null }]);
  });
  it("accepts only the invited username and preserves single-use, organization-bound role assignment", async () => {
    const token = "b".repeat(64);
    await asUser(owner, `select public.create_organization_invite('${owner}','${account("invited_user")}','viewer','${token}')`);
    expect((await asUser(owner, `select * from public.list_organization_invitations('${owner}')`)).rows[0]).toMatchObject({ username: "invited_user" });
    await expect(asUser(outsider, `select public.accept_organization_invite('${token}')`)).rejects.toThrow(/different email/);
    expect((await asUser(invitee, `select public.accept_organization_invite('${token}') as slug`)).rows).toEqual([{ slug: "local-team" }]);
    await expect(asUser(invitee, `select public.accept_organization_invite('${token}')`)).rejects.toThrow(/used/);
    expect((await asUser(invitee, "select role from public.organization_memberships")).rows).toEqual([{ role: "viewer" }]);
  });
});
