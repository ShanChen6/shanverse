import { expect, test } from "@playwright/test";

test("contact form blocks an empty submit", async ({ page }) => {
  await page.goto("/en/contact");
  await page.getByRole("button", { name: /send/i }).click();
  await expect(page).toHaveURL(/\/en\/contact$/);
  expect(await page.locator("#contact-name").evaluate((input: HTMLInputElement) => input.validity.valid)).toBe(false);
});
