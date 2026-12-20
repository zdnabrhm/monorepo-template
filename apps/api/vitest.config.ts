import { defineConfig } from "vitest/config";

import { loadRepoEnv, resolveTestDatabaseUrl } from "./test/helpers/test-db.js";

loadRepoEnv();

const testDatabaseUrl = resolveTestDatabaseUrl();

export default defineConfig({
  test: {
    environment: "node",
    include: ["test/**/*.test.ts"],
    globalSetup: ["./test/global-setup.ts"],
    fileParallelism: false,
    env: {
      DATABASE_URL: testDatabaseUrl,
      BETTER_AUTH_SECRET:
        process.env.BETTER_AUTH_SECRET ?? "test-secret-key-that-is-at-least-32-chars",
      BETTER_AUTH_URL: process.env.BETTER_AUTH_URL ?? "http://localhost:8000",
      PLATFORM_URL: process.env.PLATFORM_URL ?? "http://localhost:3000",
    },
  },
});
