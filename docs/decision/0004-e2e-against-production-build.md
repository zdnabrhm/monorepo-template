# 0004: Run E2E against a production web build

- **Date:** 2026-12-24
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0002: Testing strategy](./0002-testing-strategy.md), [0005: Design system page in production builds](./0005-design-system-page-in-production-builds.md)

> **Status note (2026-12-26):** Still accepted, except that `/design-system` is now available in E2E. See [0005](./0005-design-system-page-in-production-builds.md).

## Context

E2E tests started `apps/platform` with `vite dev`. The six tests took a median of 31.6 seconds locally, including server startup. The same tests against a production build took 22.2 seconds, including the build (three runs each).

## Decision

Build `apps/platform` at the start of every E2E run and serve it with `vite preview` on port `3001`. The API still runs with `tsx` on port `8001`.

- **Separate output:** Write the build to `apps/platform/dist-e2e`, which Git, lint, and formatting ignore. `VITE_API_URL` is embedded at build time, so this build points to the E2E API and must never replace `apps/platform/dist`.
- **API URL:** Set `VITE_API_URL` in `playwright.config.ts`. It takes priority over the value in `.env`.

## Alternatives considered

- **Keep `vite dev`:** Shows web changes immediately in Playwright's UI mode, but makes every run slower and tests code that is not what ships.
- **Reuse `apps/platform/dist`:** Avoids a second build, but that build uses the API URL from `.env` and could be out of date.
- **Run tests in parallel:** Could save more time, but the tests share one database that is cleared before each test.

## Consequences

- **Positive:** E2E runs are about 30% faster locally and test the production bundle.
- **Negative / Trade-offs:** In `pnpm test:e2e:ui`, web code changes do not appear until the command is restarted. Development-only pages such as `/design-system` are not available in E2E. Faster pages can also expose tests that do not wait for navigation to finish.
