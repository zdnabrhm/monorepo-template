import cloudflare from "@cloudflare/oxlint-config";
import { defineConfig } from "oxlint";

const cloudflareIgnorePatterns = cloudflare.ignorePatterns ?? [];

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  settings: {
    shadcn: {
      ui: "@monorepo/ui/components",
    },
  },
  ignorePatterns: [
    ...cloudflareIgnorePatterns,
    "**/dist/**",
    "**/dist-e2e/**",
    "**/routeTree.gen.ts",
    "playwright-report/**",
    "test-results/**",
    ".agent/**",
    ".agents/**",
    ".claude/**",
    ".codex/**",
    ".continue/**",
    ".cursor/**",
    ".gemini/**",
    ".opencode/**",
    ".pi/**",
    ".roo/**",
    ".turbo/**",
    ".windsurf/**",
    "packages/ui/src/**",
    "tooling/oxlint/**",
  ],
  jsPlugins: ["@shadcn/lint", "./tooling/oxlint/plugin.mjs"],
  rules: {
    "import/no-namespace": "off",
    "zstack/no-array-filter-map": "error",
    "zstack/no-atom-import": "error",
    "zstack/no-barrel-file": "error",
    "zstack/no-base-ui-outside-ui": "error",
    "zstack/no-comments": "error",
    "zstack/no-conditional-spread": "error",
    "zstack/no-module-mocking": "error",
    "zstack/no-native-primitives": "error",
    "zstack/no-reflect-apply": "error",
    "zstack/no-reflect-get": "error",
    "zstack/no-unknown-type-aliases": "error",
    "zstack/padded-if": "error",
    "shadcn/no-restyle": [
      "error",
      {
        allow: ["layout"],
        contracts: [{ pattern: "^CardTitle$", allow: ["layout", "typography"] }],
      },
    ],
    "shadcn/no-raw-colors": "error",
    "shadcn/no-arbitrary-values": "error",
    "shadcn/no-inline-styles": "error",
    "shadcn/no-unknown-classes": "error",
    "shadcn/require-static-classes": "error",
  },
  overrides: [
    {
      files: ["**/*.tsx"],
      rules: {
        "@typescript-eslint/no-misused-promises": [
          "error",
          {
            checksVoidReturn: {
              attributes: false,
            },
          },
        ],
      },
    },
    {
      files: ["apps/platform/src/routes/**/*.tsx"],
      rules: {
        "typescript/only-throw-error": "off",
        "react/only-export-components": "off",
      },
    },
    {
      files: ["apps/api/src/index.ts", "apps/api/src/lib/errors.ts"],
      rules: {
        "no-console": "off",
      },
    },
  ],
});
