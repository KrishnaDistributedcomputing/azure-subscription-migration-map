import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { createHash, randomUUID } from "node:crypto";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

let db: PGlite;
const token = "a".repeat(64), key = "b".repeat(64);
async function submit(requestId = randomUUID(), amount: number | null = 25, interest = "yes", secret = token, rateKey = key) {
  return db.query<{ id: string }>("select public.submit_product_feedback($1,$2,$3,$4,$5,'USD','monthly','Research test',true) as id", [secret, rateKey, requestId, interest, amount]);
}
async function asRole(role: "anon" | "authenticated" | "service_role", fn: () => Promise<unknown>) {
  await db.exec(`set role ${role}`);
  try { return await fn(); } finally { await db.exec("reset role"); }
}
beforeAll(async () => {
  db = new PGlite();
  await db.exec("create role anon; create role authenticated; create role service_role bypassrls; grant usage on schema public to anon,authenticated,service_role; alter default privileges in schema public grant all on tables to anon,authenticated,service_role;");
  await db.exec(await readFile(new URL("../supabase/migrations/007_product_feedback.sql", import.meta.url), "utf8"));
  await db.query("update feedback_private.settings set token_hash=$1", [createHash("sha256").update(token).digest("hex")]);
});
beforeEach(async () => { await db.exec("truncate public.product_feedback, feedback_private.submission_limits"); });
afterAll(async () => { await db?.close(); });
describe("persistent private product feedback", () => {
  it("allows only token-authorized submissions and no direct public reads or writes", async () => {
    await expect(asRole("anon", () => submit(undefined, 25, "yes", "wrong"))).rejects.toThrow(/unavailable/);
    await asRole("anon", () => submit());
    await expect(asRole("anon", () => db.query("select * from public.product_feedback"))).rejects.toThrow(/permission denied/);
    await expect(asRole("authenticated", () => db.query("select * from public.product_feedback_pricing_summary"))).rejects.toThrow(/permission denied/);
    await expect(asRole("anon", () => db.query("select * from feedback_private.settings"))).rejects.toThrow(/permission denied/);
    await expect(asRole("authenticated", () => db.query("delete from public.product_feedback"))).rejects.toThrow(/permission denied/);
    const rows = await db.query("select interest,amount,currency,billing_period,research_consent from public.product_feedback");
    expect(rows.rows).toEqual([{ interest: "yes", amount: "25.0000", currency: "USD", billing_period: "monthly", research_consent: true }]);
    expect((await asRole("service_role", () => db.query("select id from public.product_feedback")))).toMatchObject({ rows: [{ id: expect.any(String) }] });
  });
  it("makes identical retries idempotent and rejects changed content under the same request ID", async () => {
    const id = randomUUID(), first = await submit(id), second = await submit(id);
    expect(second.rows).toEqual(first.rows);
    expect((await db.query("select submissions from feedback_private.submission_limits where rate_key=$1", [key])).rows).toEqual([{ submissions: 1 }]);
    await expect(submit(id, 30)).rejects.toThrow(/already used/);
    expect((await db.query("select * from public.product_feedback")).rows).toHaveLength(1);
  });
  it("enforces five submissions per network bucket and atomic failure", async () => {
    for (let index = 0; index < 5; index++) await submit();
    await expect(submit()).rejects.toThrow(/feedback_rate_limit/);
    expect((await db.query("select * from public.product_feedback")).rows).toHaveLength(5);
    expect((await db.query("select submissions from feedback_private.submission_limits where rate_key='global'")).rows).toEqual([{ submissions: 5 }]);
  });
  it("enforces a global hourly ceiling", async () => {
    await db.exec("insert into feedback_private.submission_limits values('global',date_trunc('hour',now()),1000)");
    await expect(submit()).rejects.toThrow(/feedback_rate_limit/);
    expect((await db.query("select * from public.product_feedback")).rows).toHaveLength(0);
  });
  it("keeps unpriced responses null and separates currency, period, and interest summaries", async () => {
    await submit(undefined, null, "maybe");
    await submit(undefined, null, "free_only");
    await submit(undefined, 10);
    await submit(undefined, 30);
    await db.query("insert into public.product_feedback(request_id,interest,amount,currency,billing_period,comments,research_consent) values($1,'yes',100,'CAD','annual','Other basis',true)", [randomUUID()]);
    const rows = await db.query("select interest,currency,billing_period,responses,priced_responses,median_price from public.product_feedback_pricing_summary order by interest,currency");
    expect(rows.rows).toEqual(expect.arrayContaining([
      { interest: "yes", currency: "USD", billing_period: "monthly", responses: 2, priced_responses: 2, median_price: 20 },
      { interest: "yes", currency: "CAD", billing_period: "annual", responses: 1, priced_responses: 1, median_price: 100 },
      { interest: "maybe", currency: "USD", billing_period: "monthly", responses: 1, priced_responses: 0, median_price: null }
    ]));
  });
});
