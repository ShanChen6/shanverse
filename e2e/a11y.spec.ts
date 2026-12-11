import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["/en", "/en/blog", "/en/blog/e2e-testing", "/en/blog/tags", "/en/projects", "/en/projects/sample-project-1", "/en/games", "/en/games/2048", "/en/games/co-lau", "/en/about", "/en/contact", "/en/nothing-here"];

for (const theme of ["dark", "light"] as const) {
  test.describe(`accessibility in ${theme} mode`, () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
    });

    for (const path of PAGES) {
      test(`${path} has no WCAG 2.2 AA violations`, async ({ page }) => {
        await page.goto(path);
        await expect(page.locator("h1").first()).toBeVisible();
        const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
        expect(violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`)).toEqual([]);
      });
    }
  });
}

test("keyboard users can skip straight to the content", async ({ page }) => {
  await page.goto("/en/blog");
  await expect(async () => {
    await page.locator("body").press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused({ timeout: 1000 });
  }).toPass();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator("#main-content")).toBeFocused();
});
