# Architecture rules

## Workspace boundaries

- `apps/api` depends on `@monorepo/db`. It exports only its Hono `AppType` via `@monorepo/api/rpc` for typed RPC consumption.
- `apps/platform` depends on `@monorepo/ui` and type-only `@monorepo/api/rpc`. Never import runtime server code or `@monorepo/db` into `apps/platform`.
- `packages/db` owns database schemas, relations, migrations, and the `createDb` factory. It must not depend on any app.
- `packages/ui` owns the shared UI component library, styles, and UI hooks. It must not depend on any app or `@monorepo/db`.
- `tooling/oxlint` holds shared custom lint rules enforced across the monorepo.
- `e2e/` holds Playwright browser smoke tests exercising `apps/api` and `apps/platform` together against an isolated `*_test` database.

## Testing boundaries

- Put API integration tests in `apps/api/test/` (Vitest) exercising `app.request(...)` against a `*_test` Postgres database with real migrations and zero mocks.
- Keep `e2e/` focused on thin browser smoke flows using accessible locators (`getByRole`, `getByLabel`, `getByText`). Never run tests against the local dev database.

## Shared contracts

- Use UUID v7 for primary keys across Better Auth and application tables.
- Return application API errors in the `{ error: { code, message, issues? } }` shape defined in `apps/api/src/lib/errors.ts`.
- Infer shared types from their source (Drizzle schema, Zod schemas, Hono `AppType`, or API client return types) instead of duplicating type definitions across layers.

## Codebase-wide lint constraints

Enforced by `oxlint.config.ts`:

- No comments in application code (`zstack/no-comments`).
- No barrel files (`zstack/no-barrel-file`). Import directly from the defining module.
- No chained `.filter().map()` (`zstack/no-array-filter-map`).
- No conditional object spreads (`zstack/no-conditional-spread`).
- Pad `if` blocks with blank lines (`zstack/padded-if`).
- No module mocking in tests (`zstack/no-module-mocking`).
- No `unknown` type aliases (`zstack/no-unknown-type-aliases`), `Reflect.apply`, or `Reflect.get`.
