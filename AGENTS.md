# Agent instructions

## Working with `docs/`

Read the relevant docs before proposing changes or editing code:

- `docs/rules/`: read the rules for every layer you touch before editing (`architecture.md`, `backend.md`, `frontend.md`, `packages.md`). Update a rule file when an intentional convention change makes it stale.
- `docs/decision/`: engineering and architectural decision records (ADRs). Always use the `$engineering-decision` skill when reading, creating, updating, or superseding records in `docs/decision/`:
  - Inspect all existing ADRs before making architectural, dependency, data-model, or cross-cutting trade-offs so you do not contradict active decisions.
  - Record new decisions as `docs/decision/NNNN-kebab-case-slug.md` using the next 4-digit sequence number.
  - Maintain bidirectional `Supersedes` / `Superseded by` links when replacing a prior decision. Never delete or renumber historical records.
- `docs/product/`: product decisions named `docs/product/xxxx-meaningful-name.md` (4-digit zero-padded sequence number + kebab-case slug). Check existing files before changing user-facing behavior or scope, and add a new numbered record when making or changing a product decision.

## Hard constraints

- Do not add code comments anywhere outside `packages/ui/src/**` (`zstack/no-comments`).
- Do not add barrel files (`zstack/no-barrel-file`).
- Do not import `@ui-sdk/*`, `@shadcn/react`, or Base UI directly, or use native UI primitives outside `packages/ui` (`zstack/no-base-ui-outside-ui`, `zstack/no-native-primitives`).
- Do not bypass `@shadcn/lint` rules (`no-restyle`, `no-raw-colors`, `no-arbitrary-values`, `no-inline-styles`, `require-static-classes`).
- Do not edit generated files by hand (`apps/platform/src/routeTree.gen.ts` or applied Drizzle migrations in `packages/db/drizzle/`).
- Keep all `apps/platform/src/routes/` files flat; pages live in `routes/`, while `modules/:name/` holds reusable/domain code.
- Keep `apps/api/src/modules/:name/` structured as `router.ts`, `schema.ts`, and `service.ts` (except third-party handler mounts like Better Auth), and scope every query by session `userId`.
- Prefer inferred types from schemas, Drizzle tables, and Hono `AppType`; do not duplicate types across layers.

## Verification

Run the checks relevant to your changes before finishing:

- `pnpm format` (or `pnpm format:fix`)
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`
- `pnpm build`
