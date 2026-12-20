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
    "**/routeTree.gen.ts",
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
      files: ["packages/ui/src/**"],
      rules: {
        "@nkzw/no-instanceof": "off",
        "eslint/eqeqeq": "off",
        "import/consistent-type-specifier-style": "off",
        "react/button-has-type": "off",
        "react/only-export-components": "off",
        "shadcn/no-arbitrary-values": "off",
        "shadcn/no-inline-styles": "off",
        "shadcn/no-raw-colors": "off",
        "shadcn/no-restyle": "off",
        "shadcn/no-unknown-classes": "off",
        "shadcn/require-static-classes": "off",
        "typescript/no-duplicate-type-constituents": "off",
        "typescript/no-import-type-side-effects": "off",
        "typescript/no-unsafe-argument": "off",
        "typescript/no-unsafe-assignment": "off",
        "typescript/no-unsafe-member-access": "off",
        "unicorn/prefer-string-replace-all": "off",
        "zstack/no-array-filter-map": "off",
        "zstack/no-barrel-file": "off",
        "zstack/no-comments": "off",
        "zstack/no-native-primitives": "off",
        "zstack/padded-if": "off",
      },
    },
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
