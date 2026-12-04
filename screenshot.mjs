import { chromium } from "@playwright/test";
import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";

const url = process.argv[2] ?? "http://localhost:3000";
if (!["localhost", "127.0.0.1"].includes(new URL(url).hostname)) {
  throw new Error("Screenshot capture is limited to the local development server.");
}
const folder = join(process.cwd(), "temporary screenshots");
await mkdir(folder, { recursive: true });
const files = await readdir(folder);
const next = 1 + Math.max(0, ...files.map(name => Number(/^screenshot-(\d+)/.exec(name)?.[1] ?? 0)));
const label = (process.argv[3] ?? "").replace(/[^a-zA-Z0-9-]/g, "");
const path = join(folder, `screenshot-${next}${label ? `-${label}` : ""}.png`);
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  headless: true
});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.locator(".onboarding-card, .section-title").first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path, fullPage: true });
  console.log(path);
} finally { await browser.close(); }
