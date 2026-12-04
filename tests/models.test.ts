import { describe, expect, it } from "vitest";
import { filterLeads, ingestionSchema, leadInput, metrics, toCsv } from "../src/lib/models";
import { previewLeads } from "../src/lib/preview";
import { decryptToken, encryptToken, hashKey, newLeadKey } from "../src/lib/crypto";

const leads = previewLeads();
describe("lead validation", () => {
  it("accepts and normalizes a valid lead", () => {
    const parsed = leadInput.parse({ ...leads[0], name: "  Olivia  ", next_follow_up: "" });
    expect(parsed.name).toBe("Olivia");
    expect(parsed.next_follow_up).toBeNull();
    expect(parsed).not.toHaveProperty("owner_id");
  });
  it.each([
    { name: "" }, { email: "not-an-email" }, { value: -1 }, { value: Infinity },
    { value: 1000000000 }, { stage: "unknown" }, { next_follow_up: "2026-02-31" },
    { notes: "a".repeat(5001) }
  ])("rejects invalid input %j", patch => {
    expect(leadInput.safeParse({ ...leads[0], ...patch }).success).toBe(false);
  });
  it("requires external IDs for ingestion and restricts batch size", () => {
    const lead = { ...leads[0], external_id: "form-1" };
    expect(ingestionSchema.safeParse({ leads: [lead] }).success).toBe(true);
    expect(ingestionSchema.safeParse({ leads: [{ ...lead, external_id: "" }] }).success).toBe(false);
    expect(ingestionSchema.safeParse({ leads: Array(51).fill(lead) }).success).toBe(false);
    expect(ingestionSchema.parse({ leads: [lead] }).leads[0]).not.toHaveProperty("owner_id");
    expect(ingestionSchema.parse({ leads: [lead] }).leads[0]).not.toHaveProperty("stage");
  });
});
describe("CRM calculations", () => {
  it("computes open pipeline, won revenue, and win rate from actual leads", () => {
    const selected = [leads[0], leads[4], leads[14]];
    expect(metrics(selected, "USD")).toEqual({ total: 3, pipeline: 4800, won: 5600, conversion: 50 });
    expect(metrics([], "USD")).toEqual({ total: 0, pipeline: 0, won: 0, conversion: 0 });
  });
  it("combines case-insensitive search with platform and stage filters", () => {
    expect(filterLeads(leads, "  BLOOM  ", "instagram", "qualified").map(l => l.name)).toEqual(["Olivia Rhye"]);
    expect(filterLeads(leads, "bloom", "tiktok", "all")).toEqual([]);
    expect(filterLeads(leads, "olivia", "all", "new")).toEqual([]);
  });
  it("escapes quotes and neutralizes spreadsheet formulas", () => {
    const csv = toCsv([{ ...leads[0], name: '=HYPERLINK("https://example.com")', notes: 'Line one\n"Line two"', handle: "@handle" }]);
    expect(csv).toContain(`"'=HYPERLINK(""https://example.com"")"`);
    expect(csv).toContain(`"'@handle"`);
    expect(csv).toContain('"Line one\n""Line two"""');
    expect(csv.split("\r\n")[0].split(",")).toHaveLength(11);
    expect(csv).toContain('"currency"');
  });
});
describe("credential storage", () => {
  it("encrypts tokens with authenticated encryption and rejects tampering", () => {
    process.env.TOKEN_ENCRYPTION_KEY = Buffer.alloc(32, 7).toString("base64");
    const ciphertext = encryptToken("private-token");
    expect(ciphertext).not.toContain("private-token");
    expect(decryptToken(ciphertext)).toBe("private-token");
    expect(encryptToken("private-token")).not.toBe(ciphertext);
    const [iv, tag, body] = ciphertext.split(".");
    const changed = Buffer.from(body, "base64"); changed[0] ^= 1;
    expect(() => decryptToken([iv, tag, changed.toString("base64")].join("."))).toThrow();
  });
  it("generates unique ingestion keys and stores only deterministic hashes", () => {
    const first = newLeadKey(), second = newLeadKey();
    expect(first).toMatch(/^sd_[a-f0-9]{64}$/);
    expect(first).not.toBe(second);
    expect(hashKey(first)).toHaveLength(64);
    expect(hashKey(first)).not.toContain(first);
  });
});
