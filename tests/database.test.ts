import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { countryOptions } from "../src/lib/regions";

let db: PGlite;
const alice = "00000000-0000-4000-8000-000000000001";
const bob = "00000000-0000-4000-8000-000000000002";
const legacy = "00000000-0000-4000-8000-000000000003";

beforeAll(async () => {
  db = new PGlite();
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$
      select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
    $$;
    grant usage on schema public, auth to anon, authenticated, service_role;
    grant execute on function auth.uid() to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    insert into auth.users values ('${alice}'), ('${bob}'), ('${legacy}');
  `);
  await db.exec(await readFile(new URL("../supabase/migrations/001_socialdesk.sql", import.meta.url), "utf8"));
  await db.exec(`insert into public.leads(owner_id,name,platform,value) values ('${legacy}','Existing USD lead','manual',123.45);`);
  await db.exec(await readFile(new URL("../supabase/migrations/002_global_preferences.sql", import.meta.url), "utf8"));
});
afterAll(async () => { await db?.close(); });

async function asUser<T>(user: string, sql: string) {
  await db.exec(`set role authenticated; set request.jwt.claim.sub = '${user}';`);
  try { return await db.query<T>(sql); }
  finally { await db.exec("reset role;"); }
}

describe("PostgreSQL migration and ownership policies", () => {
  it("isolates lead reads, updates and deletes by account", async () => {
    await asUser(alice, `insert into public.leads (owner_id,name,platform) values ('${alice}','Alice lead','instagram')`);
    const other = await asUser<{ name: string }>(bob, "select name from public.leads");
    expect(other.rows).toEqual([]);
    expect((await asUser(bob, "update public.leads set name='hijacked' returning id")).rows).toEqual([]);
    expect((await asUser(bob, "delete from public.leads returning id")).rows).toEqual([]);
    expect((await asUser<{ name: string }>(alice, "select name from public.leads")).rows[0].name).toBe("Alice lead");
    await expect(asUser(bob, `insert into public.leads (owner_id,name,platform) values ('${alice}','Spoofed','tiktok')`)).rejects.toThrow(/row-level security/);
    await expect(asUser(alice, `update public.leads set owner_id='${bob}'`)).rejects.toThrow(/row-level security/);
  });
  it("keeps duplicate connector deliveries from overwriting pipeline state", async () => {
    await db.exec(`insert into public.leads(owner_id,name,platform,external_id,stage) values ('${alice}','Imported','tiktok','ext-1','won');`);
    await db.exec(`insert into public.leads(owner_id,name,platform,external_id) values ('${alice}','Repeated','tiktok','ext-1') on conflict(owner_id,platform,external_id) do nothing;`);
    const { rows } = await db.query<{ stage: string }>("select stage from public.leads where external_id='ext-1'");
    expect(rows).toEqual([{ stage: "won" }]);
  });
  it("blocks clients from reading tokens or creating ingestion keys", async () => {
    await expect(asUser(alice, "select * from public.social_credentials")).rejects.toThrow(/permission denied/);
    await expect(asUser(alice, `insert into public.lead_keys(owner_id,label,token_hash) values ('${alice}','forged','fake')`)).rejects.toThrow(/permission denied/);
    await expect(asUser(alice, "select token_hash from public.lead_keys")).rejects.toThrow(/permission denied/);
  });
  it("atomically saves account metadata and credentials for the service role only", async () => {
    const sql = `select public.save_social_connection('${alice}','instagram','account-1','mybrand',now() + interval '60 days','encrypted-token')`;
    await expect(asUser(alice, sql)).rejects.toThrow(/permission denied/);
    await db.exec("set role service_role;");
    try { await db.exec(sql); } finally { await db.exec("reset role;"); }
    expect((await asUser(alice, "select account_name from public.social_connections")).rows).toEqual([{ account_name: "mybrand" }]);
    expect((await asUser(bob, "select account_name from public.social_connections")).rows).toEqual([]);
  });
  it("enforces five active keys per account", async () => {
    for (let i = 0; i < 5; i++) await db.exec(`insert into public.lead_keys(owner_id,label,token_hash) values ('${alice}','key ${i}','hash-${i}')`);
    await expect(db.exec(`insert into public.lead_keys(owner_id,label,token_hash) values ('${alice}','sixth','hash-6')`)).rejects.toThrow(/maximum 5/);
    expect((await asUser(alice, "select id,label,created_at from public.lead_keys")).rows).toHaveLength(5);
    expect((await asUser(bob, "select id,label,created_at from public.lead_keys")).rows).toHaveLength(0);
  });
  it("preserves historical USD values when adding per-lead currencies", async () => {
    const result = await db.query<{ value: string; currency: string }>(`select value,currency from public.leads where owner_id='${legacy}'`);
    expect(result.rows).toEqual([{ value: "123.4500", currency: "USD" }]);
  });
  it("isolates persisted country preferences by account", async () => {
    await asUser(alice, `insert into public.account_preferences values ('${alice}','IN','INR','en-IN','Asia/Kolkata')`);
    expect((await asUser<{ country_code: string }>(alice, "select country_code from public.account_preferences")).rows).toEqual([{ country_code: "IN" }]);
    expect((await asUser(bob, "select * from public.account_preferences")).rows).toEqual([]);
    expect((await asUser(bob, "update public.account_preferences set country_code='GB' returning owner_id")).rows).toEqual([]);
    await expect(asUser(bob, `insert into public.account_preferences values ('${alice}','GB','GBP','en-GB','Europe/London')`)).rejects.toThrow(/row-level security/);
    await expect(asUser(alice, `update public.account_preferences set country_code='ZZ'`)).rejects.toThrow(/check constraint/);
  });
  it("accepts every listed country and region without an India-only allowlist", async () => {
    for (const country of countryOptions) {
      await db.query(`insert into public.account_preferences(owner_id,country_code,currency,locale,timezone)
        values ($1,$2,'USD','en','UTC') on conflict(owner_id) do update set country_code=excluded.country_code`, [legacy, country.code]);
    }
    expect(countryOptions.length).toBeGreaterThan(240);
  });
});
