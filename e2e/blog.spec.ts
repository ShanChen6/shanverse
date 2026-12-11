import { expect, test } from "@playwright/test";

import { clickUntilUrl } from "./helpers";

test("search filters the article list in place", async ({ page }) => {
  await page.goto("/en/blog");
  const search = page.getByRole("combobox", { name: "Search articles" }).first();
  // Typing before hydration is lost, so retry until the search takes.
  await expect(async () => {
    await search.fill("end to end");
    await search.press("Enter");
    await expect(page).toHaveURL(/q=end/, { timeout: 1000 });
  }).toPass();
  await expect(page.getByRole("link", { name: "Testing a Next.js app end to end" }).first()).toBeVisible();
  await expect(page.getByText("Sample article 5")).toHaveCount(0);
});

test("category chip narrows the list", async ({ page }) => {
  await page.goto("/en/blog");
  await clickUntilUrl(page, page.getByText("Backend & Database", { exact: false }).first(), /category=/);
  await expect(page.getByRole("link", { name: "Sample article 2", exact: true }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Sample article 3", exact: true })).toHaveCount(0);
});

test("pager moves to the next page", async ({ page }) => {
  await page.goto("/en/blog");
  const pager = page.getByRole("navigation", { name: "Pagination" });
  await clickUntilUrl(page, pager.locator('a[href*="page=2"]').first(), /page=2/);
  await expect(pager.locator('[aria-current="page"]')).toHaveText("2");
});

test("article page shows the post, its contents and share image", async ({ page }) => {
  await page.goto("/en/blog/e2e-testing");
  await expect(page.locator("h1")).toHaveText("Testing a Next.js app end to end");
  await expect(page.locator("article h2", { hasText: "Writing the first test" })).toBeVisible();
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(image).toContain("/api/og?kind=post");
  const card = await page.request.get(image!);
  expect(card.status()).toBe(200);
  expect(card.headers()["content-type"]).toBe("image/png");
});

test("tag page lists the tagged articles", async ({ page }) => {
  await page.goto("/en/blog/tags/postgresql");
  await expect(page.locator("h1")).toHaveText("PostgreSQL");
  await expect(page.getByRole("link", { name: "Sample article 2", exact: true }).first()).toBeVisible();
});
