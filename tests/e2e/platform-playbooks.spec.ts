import { test, expect } from "@playwright/test";
const names = ["Gumroad", "Payhip", "Etsy", "Stan", "Beacons", "Lemon Squeezy", "Whop", "Skool", "Circle", "Substack", "beehiiv", "Kit", "Udemy", "Maven", "Skillshare", "Thinkific", "Teachable", "Kajabi", "Podia", "LinkedIn", "Upwork", "Contra", "Topmate", "PartnerStack", "impact.com", "Awin", "Collabstr", "Content Rewards"];

test("permitted official logos retain colors and proportions without replacing platform names", async ({ page }) => {
  await page.goto("/#platform-playbooks");
  const section = page.getByRole("region", { name: "Platform launch playbooks" });
  await expect(section.locator("img[data-platform-logo]")).toHaveCount(3);
  await expect(section.locator(".platform-lettermark")).toHaveCount(28);
  await expect(section.locator(".platform-logo-notice")).toContainText("not affiliated with, endorsed by, or integrated with");
  for (const [id, name] of [["circle", "Circle"], ["lemonsqueezy", "Lemon Squeezy"], ["kit", "Kit"]]) {
    const article = section.getByRole("article", { name: `${name} launch playbook`, exact: true });
    const logo = article.locator(`img[data-platform-logo=${id}]`);
    await logo.scrollIntoViewIfNeeded();
    await expect(logo).toHaveAttribute("alt", "");
    await expect.poll(() => logo.evaluate(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)).toBe(true);
    const style = await logo.evaluate(image => {
      if (!(image instanceof HTMLImageElement)) throw new Error("Expected an official logo image.");
      const rect = image.getBoundingClientRect();
      const css = getComputedStyle(image);
      return { ratioDifference: Math.abs(rect.width / rect.height - image.naturalWidth / image.naturalHeight), filter: css.filter, blend: css.mixBlendMode, opacity: css.opacity };
    });
    expect(style.ratioDifference).toBeLessThan(0.02);
    expect(style.filter).toBe("none");
    expect(style.blend).toBe("normal");
    expect(style.opacity).toBe("1");
    await article.locator("summary").click({ position: { x: 20, y: 20 } });
    await expect(article.getByRole("link", { name: "Logo usage guidelines" })).toHaveAttribute("href", /^https:\/\//);
    await article.locator("summary").click({ position: { x: 20, y: 20 } });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await section.getByLabel("Search platform playbooks").fill("LinkedIn");
  await expect(section.locator("img[data-platform-logo]")).toHaveCount(0);
  await expect(section.getByRole("heading", { name: "LinkedIn", exact: true })).toBeVisible();
});

test("failed logo loading shows an explicit message and preserves the text guide", async ({ page }) => {
  await page.route("**/platform-logos/circle.png*", route => route.abort());
  await page.goto("/#platform-playbooks");
  const section = page.getByRole("region", { name: "Platform launch playbooks" });
  const circle = section.getByRole("article", { name: "Circle launch playbook", exact: true });
  await circle.locator("summary").scrollIntoViewIfNeeded();
  await expect(section.getByRole("status").filter({ hasText: "logo could not be loaded" })).toBeVisible();
  await expect(circle.locator("img[data-platform-logo]")).toHaveCount(0);
  await expect(circle.locator(".platform-lettermark")).toHaveText("C");
  await circle.locator("summary").click({ position: { x: 20, y: 20 } });
  await expect(circle.getByRole("heading", { name: "Selling strategy", exact: true })).toBeVisible();
});

test("all 28 platform sections have selling, launch, and audience guidance", async ({ page }) => {
  test.setTimeout(90_000);
  const mutations: string[] = [];
  page.on("request", request => { if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method()) && !request.url().includes("/__nextjs")) mutations.push(request.url()); });
  await page.goto("/");
  const section = page.getByRole("region", { name: "Platform launch playbooks" });
  await expect(section.locator(".platform-category")).toHaveCount(10);
  await expect(section.getByRole("article")).toHaveCount(31);
  for (const name of names) {
    const article = section.getByRole("article", { name: `${name} launch playbook`, exact: true }).first();
    await article.locator("summary").click({ position: { x: 20, y: 20 } });
    await expect(article.getByRole("heading", { name: "Selling strategy", exact: true })).toBeVisible();
    await expect(article.getByRole("heading", { name: "How to launch your store or offer" })).toBeVisible();
    await expect(article.getByRole("heading", { name: "How to build your audience" })).toBeVisible();
    await expect(article.getByRole("checkbox")).toHaveCount(6);
    await expect(article.getByRole("link", { name: "Official platform", exact: true })).toHaveAttribute("href", /^https:\/\//);
    await article.locator("summary").click({ position: { x: 20, y: 20 } });
  }
  expect(mutations).toEqual([]);
});

test("goal/search filters preserve local planning and handle no results on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const section = page.getByRole("region", { name: "Platform launch playbooks" });
  await section.getByRole("button", { name: "Sell software, licences, or SaaS", exact: true }).click();
  await expect(section.getByRole("article")).toHaveCount(3);
  await section.getByLabel("Search platform playbooks").fill("gumroad");
  const gumroad = section.getByRole("article", { name: "Gumroad launch playbook" }).first();
  await gumroad.locator("summary").click({ position: { x: 20, y: 20 } });
  await gumroad.getByLabel("Plan Gumroad launch step 1").check();
  await expect(gumroad.locator("summary")).toContainText("1/6 steps marked planned");
  await section.getByRole("button", { name: "Create a paid community", exact: true }).click();
  await expect(section.getByText(/No platform playbooks match/)).toBeVisible();
  await section.getByRole("button", { name: "Clear playbook filters" }).click();
  await expect(section.getByRole("article")).toHaveCount(31);
  await gumroad.locator("summary").click({ position: { x: 20, y: 20 } });
  await expect(gumroad.getByLabel("Plan Gumroad launch step 1")).toBeChecked();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(section.getByRole("link", { name: "Practice a growth plan" })).toHaveAttribute("href", "/demo?tab=growth&store=digital");
  await page.reload();
  await gumroad.locator("summary").click({ position: { x: 20, y: 20 } });
  await expect(gumroad.getByLabel("Plan Gumroad launch step 1")).not.toBeChecked();
});

test("visible category membership and shared checklist progress stay consistent", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "Platform launch playbooks" });
  const expected = [
    ["Digital downloads", ["Gumroad", "Payhip", "Etsy"]],
    ["Social-audience stores", ["Payhip", "Stan", "Beacons"]],
    ["Software & licences", ["Gumroad", "Lemon Squeezy", "Whop"]],
    ["Paid communities", ["Whop", "Skool", "Circle"]],
    ["Paid newsletters", ["Substack", "beehiiv", "Kit"]],
    ["Marketplace courses", ["Udemy", "Maven", "Skillshare"]],
    ["Branded training", ["Thinkific", "Teachable", "Kajabi", "Podia"]],
    ["Consulting & services", ["LinkedIn", "Upwork", "Contra", "Topmate"]],
    ["Affiliate programs", ["PartnerStack", "impact.com", "Awin"]],
    ["Creator content & clipping", ["Collabstr", "Content Rewards"]]
  ] as const;
  for (const [category, platforms] of expected) {
    const group = section.getByRole("region", { name: category, exact: true });
    await expect(group.locator(".platform-name")).toHaveText([...platforms]);
  }
  const ids = await section.locator("[id]").evaluateAll(elements => elements.map(element => element.id));
  expect(new Set(ids).size).toBe(ids.length);
  const downloads = section.getByRole("region", { name: "Digital downloads", exact: true }).getByRole("article", { name: "Gumroad launch playbook" });
  const software = section.getByRole("region", { name: "Software & licences", exact: true }).getByRole("article", { name: "Gumroad launch playbook" });
  await downloads.locator("summary").click({ position: { x: 20, y: 20 } });
  await downloads.getByLabel("Plan Gumroad audience step 1").check();
  await software.locator("summary").click({ position: { x: 20, y: 20 } });
  await expect(software.getByLabel("Plan Gumroad audience step 1")).toBeChecked();
  await software.getByLabel("Plan Gumroad audience step 1").uncheck();
  await expect(downloads.getByLabel("Plan Gumroad audience step 1")).not.toBeChecked();
  await section.getByLabel("Search platform playbooks").fill("gumroad");
  await expect(section.locator(".platform-category")).toHaveCount(2);
  await expect(section.getByRole("status").first()).toContainText("1 of 28 distinct platforms across 2 categories");
});

test("SocialDesk logo and accessible brand actions are consistent on public pages", async ({ page }) => {
  for (const path of ["/", "/demo", "/login"]) {
    await page.goto(path);
    const logo = page.locator(".socialdesk-mark").first();
    await expect(logo).toHaveAttribute("src", /^\/icon\.svg(?:\?[^#]*)?$/);
    await expect(logo).toHaveAttribute("alt", "");
    await expect.poll(() => logo.evaluate(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)).toBe(true);
    await expect(page.locator(".socialdesk-wordmark").first()).toHaveText("socialdesk.");
    expect(await page.locator("body").evaluate(element => getComputedStyle(element).backgroundImage)).toContain("radial-gradient");
    const contrast = await page.locator(".food-coral, .button.primary").first().evaluate(element => {
      const luminance = (rgb: string) => rgb.match(/\d+/g)!.slice(0, 3).map(value => {
        const channel = Number(value) / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      }).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
      const style = getComputedStyle(element);
      const values = [luminance(style.color), luminance(style.backgroundColor)].sort((a, b) => b - a);
      return (values[0] + 0.05) / (values[1] + 0.05);
    });
    expect(contrast).toBeGreaterThanOrEqual(4.5);
  }
  const icon = await page.request.get("/icon.svg");
  expect(icon.status()).toBe(200);
  expect(await icon.text()).toContain('id="coral"');
});
