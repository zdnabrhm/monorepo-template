import { defineConfig, devices } from "@playwright/test";

import { loadRepoEnv, resolveTestDatabaseUrl } from "./e2e/helpers/test-db";

loadRepoEnv();

const apiPort = 8001;
const platformPort = 3001;
const apiUrl = `http://localhost:${apiPort}`;
const platformUrl = `http://localhost:${platformPort}`;
const platformOutDir = "dist-e2e";
const vite = "pnpm --filter @monorepo/platform exec vite";
const testDatabaseUrl = resolveTestDatabaseUrl();
const betterAuthSecret =
  process.env.BETTER_AUTH_SECRET ?? "test-secret-key-that-is-at-least-32-chars";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  globalSetup: "./e2e/global-setup.ts",
  use: {
    baseURL: platformUrl,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        contextOptions: { reducedMotion: "reduce" },
      },
    },
  ],
  webServer: [
    {
      command: "pnpm --filter @monorepo/api exec tsx --conditions=development src/index.ts",
      url: apiUrl,
      reuseExistingServer: false,
      env: {
        ...process.env,
        DATABASE_URL: testDatabaseUrl,
        PORT: String(apiPort),
        BETTER_AUTH_URL: apiUrl,
        BETTER_AUTH_SECRET: betterAuthSecret,
        PLATFORM_URL: platformUrl,
      },
    },
    {
      command: `${vite} build --outDir ${platformOutDir} && ${vite} preview --outDir ${platformOutDir} --port ${platformPort} --strictPort`,
      url: platformUrl,
      reuseExistingServer: false,
      env: {
        ...process.env,
        VITE_API_URL: apiUrl,
      },
    },
  ],
});
