import { expect, test } from "@playwright/test";

import { clickUntilUrl } from "./helpers";

test.describe("main pages", () => {
  for (const [path, heading] of [
    ["/en", /ShanDev|build/i],
    ["/en/blog", /Notes from building software/],
    ["/en/projects", /./],
    ["/en/games", /./],
    ["/en/about", /./],
    ["/en/contact", /./],
  ] as const) {
    test(`${path} renders without errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1").first()).toHaveText(heading);
      await expect(page.locator("header nav").first()).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  test("header links move between pages without a full reload", async ({ page }) => {
    await page.goto("/en");
    await page.evaluate(() => ((window as Window & { __kept?: boolean }).__kept = true));
    await clickUntilUrl(page, page.locator("header nav").first().getByRole("link", { name: "Blog", exact: true }), /\/en\/blog$/);
    expect(await page.evaluate(() => (window as Window & { __kept?: boolean }).__kept)).toBe(true);
  });

  test("links prefetch when pointed at, not when they scroll into view", async ({ page }) => {
    const prefetched: string[] = [];
    page.on("request", (request) => {
      if (request.headers()["next-router-prefetch"]) prefetched.push(new URL(request.url()).pathname);
    });
    await page.goto("/en", { waitUntil: "networkidle" });
    expect(prefetched).toEqual([]);
    await page.locator("header nav").first().getByRole("link", { name: "Blog", exact: true }).hover();
    await expect.poll(() => prefetched).toContain("/en/blog");
    expect(new Set(prefetched)).toEqual(new Set(["/en/blog"]));
  });
});

test.describe("routing", () => {
  test("unprefixed and Vietnamese URLs redirect to English", async ({ page }) => {
    await page.goto("/about");
    await expect(page).toHaveURL(/\/en\/about$/);
    await page.goto("/vi/blog");
    await expect(page).toHaveURL(/\/en\/blog$/);
  });

  test("old tag links redirect to the tag page", async ({ page }) => {
    await page.goto("/en/blog?tag=testing");
    await expect(page).toHaveURL(/\/en\/blog\/tags\/testing$/);
  });

  test("missing pages answer 404", async ({ request }) => {
    for (const path of ["/en/nothing-here", "/en/blog/no-such-post", "/en/projects/no-such-project"]) {
      expect((await request.get(path)).status(), path).toBe(404);
    }
  });
});
