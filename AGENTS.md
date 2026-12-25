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

Run only the checks your change can affect:

- Docs or skills only: `pnpm format`
- Any code: `pnpm format:fix`, `pnpm lint`, `pnpm typecheck`
- `apps/api` or `packages/db`: also `pnpm test`
- Sign-in, tasks, navigation, or theme behavior: also `pnpm test:e2e`
- Dependencies, or build and environment config: also `pnpm build`

Keep heavy commands cheap:

- `pnpm test:e2e` is the most expensive check. While iterating, run one test with `pnpm test:e2e -g "<test title>"`, then run the full suite once before finishing.
- Do not run `pnpm test:e2e`, `pnpm test`, or `pnpm build` at the same time as each other. The two test commands also share one database.
- Stop the dev servers and browsers you started when you finish.
- Tests do not require Docker. If it is not running, set `TEST_DATABASE_URL` to any running Postgres, with a database name that ends in `_test`. Do not create a new Postgres cluster.
