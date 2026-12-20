# 0001: Flat routes and module boundaries

- **Date:** 2026-12-20
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** None

## Context

In a full-stack monorepo with TanStack Router on the frontend (`apps/platform`) and Hono on the backend (`apps/api`), splitting page components from route definitions creates unnecessary indirection (`routes/` becomes a thin re-export layer while `modules/*/components/` fills up with single-use `*-page.tsx` files). At the same time, keeping routes flat avoids deep nested directory hierarchies while still letting each domain group its shared logic.

## Decision

Adopt clear, symmetric module boundaries across both apps:

- **Backend (`apps/api/src/modules/<module>/`):** Organize domain modules into `router.ts` (HTTP routing and validation), `schema.ts` (Zod schemas and inferred input types), and `service.ts` (user-scoped Drizzle queries and domain logic). Third-party handler mounts like Better Auth in `modules/auth/` are the explicit exception.
- **Frontend (`apps/platform/src/`):**
  - Keep `routes/` flat using TanStack Router dot notation. Route files own page composition, route config (`beforeLoad`, `validateSearch`), page state, and small page-only helpers.
  - Use `modules/<module>/` for domain code: `components/` for extracted domain components (never `*-page.tsx` wrappers), `hooks/` for reusable module hooks, `types.ts` for inferred TypeScript types, `schema.ts` for runtime Zod schemas, `api.ts` for typed Hono RPC calls, and `queries.ts` for TanStack Query options.
  - Keep cross-module app shell components and global hooks in `src/components/` and `src/hooks/`.

## Alternatives considered

- **Thin route wrappers + `*-page.tsx` in `modules/*/components/`:** Duplicates files for every route and hides route-level hooks (`Route.useParams`, `Route.useSearch`) behind manual `from` strings.
- **Nested route folders with colocated `-components/`:** Keeps single-route components next to their route, but breaks the preference for flat route files and splits domain UI between `routes/` and `modules/`.

## Consequences

- **Positive:** One place to find a page (`routes/`), one place to find domain building blocks (`modules/`), and direct use of TanStack Router's inferred route hooks (`Route.useParams()`, `Route.useSearch()`, `Route.useNavigate()`).
- **Negative / Trade-offs:** Single-route domain components (like a feature table or form) still live in `modules/<module>/components/` rather than beside a single route file, so contributors should keep small page-only markup inline in the route file instead of over-extracting.
