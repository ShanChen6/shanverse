import { expect, type Locator, type Page } from "@playwright/test";

// A click that lands while React is still hydrating can be dropped, so retry until the URL changes.
export async function clickUntilUrl(page: Page, target: Locator, url: RegExp) {
  await expect(async () => {
    await target.click();
    await expect(page).toHaveURL(url, { timeout: 1000 });
  }).toPass();
}
