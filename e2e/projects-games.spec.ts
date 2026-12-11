import { expect, test } from "@playwright/test";

import { clickUntilUrl } from "./helpers";

test("status chip filters projects", async ({ page }) => {
  await page.goto("/en/projects");
  await clickUntilUrl(page, page.getByRole("link", { name: "In Progress", exact: true }), /status=/);
  await expect(page.getByText("Sample Mobile App").first()).toBeVisible();
  await expect(page.getByText("Sample API")).toHaveCount(0);
});

test("project detail shows the case study", async ({ page }) => {
  await page.goto("/en/projects/sample-project-1");
  await expect(page.locator("h1")).toHaveText("Sample Dashboard");
  await expect(page.getByRole("heading", { name: "Key features" }).first()).toBeVisible();
});

test("games list opens a game", async ({ page }) => {
  await page.goto("/en/games");
  await clickUntilUrl(page, page.locator('a[href="/en/games/2048"]:not([aria-hidden="true"])').first(), /\/en\/games\/2048$/);
  await expect(page.locator("h1")).toContainText("2048");
});
