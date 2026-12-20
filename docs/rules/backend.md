# Backend rules (`apps/api`)

## Module layout

Each domain module lives in `apps/api/src/modules/<module-name>/` with three files:

- `router.ts`: Hono sub-app defining HTTP endpoints, request validation, status codes, and error mapping.
- `schema.ts`: Zod schemas and inferred input/query types (`z.output<typeof ...>`). Derive enum validators from `@monorepo/db` schema exports when available.
- `service.ts`: Drizzle queries and domain logic, taking explicit `userId` and validated inputs instead of Hono `Context`.

Exception: third-party integration modules that mount an external handler (such as Better Auth in `apps/api/src/modules/auth/`) only keep their integration config (`auth.ts`) and Hono middleware (`require-session.ts`).

## Routing and RPC typing

- Mount domain routers in `apps/api/src/app.ts` using chained `.route(...)` calls so `AppType` preserves every route signature for `hono/client`.
- Validate params, query strings, and JSON bodies with `zValidator(..., validationError)` from `@hono/zod-validator` and `apps/api/src/lib/errors.ts`.
- Throw `ApiError` for expected application errors (401, 403, 404, 409, etc.) and let `handleError` serialize responses.

## Auth and data scoping

- Protect authenticated routes with `requireSession` middleware.
- Scope every database read, update, and delete in `service.ts` by the session `userId`.
- Use the shared `db` instance from `apps/api/src/db.ts` and validated environment variables from `apps/api/src/env.ts`.
- Keep local relative imports using `.js` extensions to match Node ESM module resolution.
