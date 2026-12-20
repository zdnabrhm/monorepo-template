# 0002: Testing strategy

- **Date:** 2026-12-20
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0001: Flat routes and module boundaries](./0001-flat-routes-and-module-boundaries.md)

## Context

The monorepo template enforces strong static checks (TypeScript, Zod schemas, Oxlint, and `zstack/no-module-mocking`), but had no automated runtime tests. Critical runtime behaviors cannot be proven by types alone: Better Auth session enforcement, per-user `userId` isolation in Drizzle queries, API error contracts, SQL wildcard escaping, CORS/cookie wiring, and URL-backed frontend navigation.

At the same time, tests in a template must stay fast, deterministic, easy to understand, and isolated from the local development database and dev servers.

## Decision

Adopt a two-layer testing strategy backed by a dedicated test database (`*_test`, derived from `DATABASE_URL` or set via `TEST_DATABASE_URL`):

- **API integration tests (`apps/api/test/`, Vitest):** Run against real Postgres using migrations from `packages/db/drizzle/` and call `app.request(...)` directly on the Hono app with zero module mocks. Cover authentication, per-user data isolation, validation error contracts, CRUD lifecycle, filtering/search escaping, sorting, and pagination. Run via `pnpm test`.
- **Browser E2E smoke tests (`e2e/`, Playwright):** Maintain a thin, Chromium-only smoke suite using accessible locators (`getByRole`, `getByLabel`, `getByText`). Boot isolated `apps/api` (port `8001`) and `apps/platform` (port `3001`) instances against the test database so E2E never collides with `pnpm dev`. Cover cross-layer auth redirects, session persistence, and core CRUD/URL-state flows. Run via `pnpm test:e2e` and `pnpm test:e2e:ui`.
- **Test database safety:** Test setup refuses to create or truncate any database whose name does not end in `_test`. Tables are truncated between tests and files run sequentially to keep runs deterministic.
- **No formal verification (`tla-ts`) in the base template:** Omit TLA+ / `tla-ts` from the template because the reference domain is single-user CRUD without distributed state or concurrency protocols. Downstream projects with complex state machines or concurrent protocols can adopt formal verification selectively for those pure state models.

## Alternatives considered

- **Mocked unit tests for services and routers:** Violates `zstack/no-module-mocking`, couples tests to Drizzle query internals, and misses real SQL, migration, and auth middleware bugs.
- **Full Playwright E2E coverage for all edge cases:** Slower and more brittle than hitting `app.request(...)` directly; exhaustive validation and query edge cases belong in fast API integration tests.
- **Including `tla-ts` in the base template:** Adds experimental tooling churn and requires separate pure-TS state models that do not directly verify Drizzle, Better Auth, or React code.

## Consequences

- **Positive:** Fast feedback on backend invariants (`pnpm test`), real cross-stack confidence in a browser (`pnpm test:e2e`), zero mocks, and safe separation from local dev data and dev servers.
- **Negative / Trade-offs:** Integration and E2E tests require Postgres to be running (`pnpm db:up`), and Playwright requires Chromium to be installed (`pnpm exec playwright install chromium`).
