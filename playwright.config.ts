import { resolve } from "node:path";
import { defineConfig, devices } from "@playwright/test";

// End-to-end tests run against a production build that reads a mocked Notion (e2e/notion-mock.cjs).
const PORT = 3300;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL: `http://localhost:${PORT}`, trace: "off" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] }, testIgnore: /mobile\.spec\.ts/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /mobile\.spec\.ts/ },
  ],
  webServer: {
    // Drop cached Notion responses from an earlier build so the mock is what gets rendered.
    command: `rm -rf .next/cache/fetch-cache && pnpm build && pnpm start -p ${PORT}`,
    url: `http://localhost:${PORT}/en`,
    timeout: 300_000,
    reuseExistingServer: !process.env.CI,
    env: {
      NODE_OPTIONS: `--require ${resolve("e2e/notion-mock.cjs")}`,
      NOTION_TOKEN: "e2e",
      NOTION_DATABASE_ID: "posts",
      NOTION_POSTS_DATA_SOURCE_ID: "posts",
      NOTION_PROJECTS_DATA_SOURCE_ID: "projects",
      NOTION_GAMES_DATA_SOURCE_ID: "games",
      NEXT_PUBLIC_SITE_URL: `http://localhost:${PORT}`,
      NEXT_TELEMETRY_DISABLED: "1",
    },
  },
});
