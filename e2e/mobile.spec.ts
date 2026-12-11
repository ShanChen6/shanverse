import { expect, test } from "@playwright/test";

import { clickUntilUrl } from "./helpers";

test("bottom tab bar reaches every section", async ({ page }) => {
  await page.goto("/en");
  for (const name of ["Blog", "Projects", "Games", "About"]) {
    await clickUntilUrl(page, page.getByRole("navigation").last().getByRole("link", { name, exact: true }), new RegExp(`/en/${name.toLowerCase()}$`));
  }
});

test("pages do not scroll sideways", async ({ page }) => {
  for (const path of ["/en", "/en/blog", "/en/blog/e2e-testing", "/en/projects", "/en/games", "/en/about"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
