import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { bioLinks, iconRow } from "../content/links";

test("/links: every link in order, no site chrome, dark in either theme, never sideways @mobile", async ({ page }) => {
  for (const theme of ["day", "night"]) {
    await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
    const res = await page.goto("/links");
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Chanitha Abeygunawardena");
    const buttons = page.locator(".lk-btn");
    expect(await buttons.evaluateAll((els) => els.map((e) => e.getAttribute("href")))).toEqual(bioLinks.map((l) => l.href));
    await expect(page.locator(".lk-row a")).toHaveCount(iconRow.length);
    for (const a of await page.locator(".lk a").all()) {
      const box = (await a.boundingBox())!;
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    }
    await expect(page.locator(".site-nav, .oracle-coin, .grain")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const ground = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
    expect(ground.match(/\d+/g)!.slice(0, 3).every((c) => Number(c) < 60)).toBe(true);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual([]);
  }
});

test("/links: kept out of search, and its images load @mobile", async ({ page, request }) => {
  await page.goto("/links", { waitUntil: "networkidle" });
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("/links");
  for (const img of await page.locator(".lk img").all()) {
    expect(await img.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  }
});

test("/links: Website opens the home page in the same tab @mobile", async ({ page }) => {
  await page.goto("/links");
  await page.locator(".lk-btn", { hasText: "Website" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".site-nav")).toBeVisible({ timeout: 10_000 });
});
