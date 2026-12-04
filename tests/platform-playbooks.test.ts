import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { filterPlatformPlaybooks, groupPlatformPlaybooks, isPlaybookGoal, platformLogoAssets, platformPlaybooks, playbookCategories, playbookGoals, togglePlaybookStep } from "../src/lib/platform-playbooks";

const names = ["Gumroad", "Payhip", "Etsy", "Stan", "Beacons", "Lemon Squeezy", "Whop", "Skool", "Circle", "Substack", "beehiiv", "Kit", "Udemy", "Maven", "Skillshare", "Thinkific", "Teachable", "Kajabi", "Podia", "LinkedIn", "Upwork", "Contra", "Topmate", "PartnerStack", "impact.com", "Awin", "Collabstr", "Content Rewards"];
describe("complete platform launch playbooks", () => {
  it("includes only permission-reviewed logos with unchanged source bytes and intrinsic dimensions", () => {
    expect(platformLogoAssets.map(asset => asset.platform).sort()).toEqual(["circle", "kit", "lemonsqueezy"]);
    for (const asset of platformLogoAssets) {
      expect(platformPlaybooks.some(platform => platform.id === asset.platform)).toBe(true);
      expect(asset.src).toMatch(/^\/platform-logos\/[a-z]+\.(png|svg)$/);
      expect(new URL(asset.source).protocol).toBe("https:");
      expect(new URL(asset.guidelines).protocol).toBe("https:");
      expect(asset.permission.length).toBeGreaterThan(80);
      const bytes = readFileSync(new URL(`../public${asset.src}`, import.meta.url));
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(asset.sha256);
      if (asset.src.endsWith(".png")) {
        expect(bytes.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
        expect(bytes.readUInt32BE(16)).toBe(asset.width);
        expect(bytes.readUInt32BE(20)).toBe(asset.height);
      } else {
        const svg = bytes.toString("utf8");
        expect(svg).toContain(`viewBox="0 0 ${asset.width} ${asset.height}"`);
        expect(svg).not.toMatch(/<(script|foreignObject|image)\b/i);
      }
    }
  });
  it("covers every requested platform once with strategy and concrete launch/audience steps", () => {
    expect(platformPlaybooks.map(item => item.name).sort()).toEqual([...names].sort());
    expect(new Set(platformPlaybooks.map(item => item.id)).size).toBe(28);
    expect(Object.keys(playbookGoals)).toHaveLength(10);
    for (const item of platformPlaybooks) {
      expect(item.strategy.length).toBeGreaterThan(80);
      expect(item.launch).toHaveLength(3); expect(item.audience).toHaveLength(3);
      expect(new Set([...item.launch, ...item.audience]).size).toBe(6);
      for (const step of [...item.launch, ...item.audience]) expect(step.length).toBeGreaterThan(20);
      expect(new URL(item.url).protocol).toBe("https:");
      if (item.reference) expect(new URL(item.reference).protocol).toBe("https:");
      expect(item.metric.length).toBeGreaterThan(20);
    }
  });
  it.each([["downloads", 3], ["social", 3], ["software", 3], ["community", 3], ["newsletter", 3], ["marketplace_courses", 3], ["training", 4], ["services", 4], ["affiliate", 3], ["content", 2]] as const)("preserves the requested %s recommendations", (goal, count) => {
    expect(filterPlatformPlaybooks("", goal)).toHaveLength(count);
    const categories = groupPlatformPlaybooks("", goal);
    expect(categories).toHaveLength(1);
    expect(categories[0].id).toBe(goal);
    expect(categories[0].platforms).toHaveLength(count);
  });
  it("groups all platforms under ten categories and cross-lists only the three shared recommendations", () => {
    const categories = groupPlatformPlaybooks("", "all");
    expect(categories).toHaveLength(10);
    const ids = categories.flatMap(category => category.platforms.map(item => item.id));
    expect(ids).toHaveLength(31);
    expect(new Set(ids).size).toBe(28);
    expect(["gumroad", "payhip", "whop"].map(id => ids.filter(value => value === id).length)).toEqual([2, 2, 2]);
    expect(groupPlatformPlaybooks("gumroad", "all").map(category => category.id)).toEqual(["downloads", "software"]);
    expect(groupPlatformPlaybooks("gumroad", "community")).toHaveLength(0);
    expect(groupPlatformPlaybooks("no such platform", "all")).toHaveLength(0);
  });
  it("provides unique category identities with readable color accents", () => {
    const luminance = (hex: string) => hex.match(/[a-f0-9]{2}/gi)!.map(value => {
      const channel = parseInt(value, 16) / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    }).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
    expect(new Set(Object.values(playbookCategories).map(category => category.accent)).size).toBe(10);
    for (const category of Object.values(playbookCategories)) {
      expect(category.title.length).toBeGreaterThan(10);
      expect(category.description.length).toBeGreaterThan(40);
      expect(category.accent).toMatch(/^#[a-f0-9]{6}$/);
      expect(category.tint).toMatch(/^#[a-f0-9]{6}$/);
      expect((luminance("#fffaf0") + 0.05) / (luminance(category.accent) + 0.05)).toBeGreaterThanOrEqual(4.5);
      expect((luminance(category.tint) + 0.05) / (luminance(category.accent) + 0.05)).toBeGreaterThanOrEqual(4.5);
    }
  });
  it("combines goal and case-insensitive platform search without inventing matches", () => {
    expect(filterPlatformPlaybooks("  GUMROAD ", "software").map(item => item.id)).toEqual(["gumroad"]);
    expect(filterPlatformPlaybooks("Gumroad", "community")).toHaveLength(0);
    expect(filterPlatformPlaybooks("no such platform", "all")).toHaveLength(0);
    expect(filterPlatformPlaybooks("", "all")).toHaveLength(28);
    expect(isPlaybookGoal("toString")).toBe(false);
    expect(() => filterPlatformPlaybooks("x".repeat(121), "all")).toThrow();
  });
  it("keeps six local planning steps per platform immutable and isolated", () => {
    const first = togglePlaybookStep([], "gumroad", "launch", 0);
    const second = togglePlaybookStep(first, "payhip", "audience", 2);
    expect(first).toEqual(["gumroad:launch:0"]);
    expect(second).toEqual(["gumroad:launch:0", "payhip:audience:2"]);
    expect(togglePlaybookStep(second, "gumroad", "launch", 0)).toEqual(["payhip:audience:2"]);
    expect(() => togglePlaybookStep([], "unknown", "launch", 0)).toThrow();
    expect(() => togglePlaybookStep([], "gumroad", "launch", 3)).toThrow();
    expect(() => togglePlaybookStep([], "gumroad", "launch", 0.5)).toThrow();
  });
  it("distinguishes royalty, referral, professional discovery, and campaign workflows", () => {
    expect(platformPlaybooks.find(item => item.id === "skillshare")?.model).toContain("not direct per-course");
    expect(platformPlaybooks.find(item => item.id === "linkedin")?.caveat).toContain("does not assume native");
    expect(platformPlaybooks.find(item => item.id === "content-rewards")?.caveat).toContain("not a conventional store");
    expect(platformPlaybooks.filter(item => item.goals.includes("affiliate")).every(item => /affiliate.*program/i.test(item.model))).toBe(true);
  });
});
