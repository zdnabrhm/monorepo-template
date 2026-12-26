# Packages rules (`packages/*` and `tooling/*`)

## `@monorepo/db` (`packages/db`)

- Define tables and enums in `packages/db/src/schema/<domain>.ts` and export them via the `./schema/*` package export.
- Register all table relations in `packages/db/src/relations.ts` using Drizzle v2 `defineRelations`.
- Generate UUID v7 primary keys via `$defaultFn(uuidv7)` for application tables.
- Keep `packages/db/src/index.ts` limited to the `createDb` factory and `Database` type; do not instantiate a global connection inside the package.
- After any schema change, run `pnpm db:generate` and `pnpm db:migrate`. Never edit applied migration files manually.

## `@monorepo/ui` (`packages/ui`)

- `packages/ui` is the sole boundary for shadcn/ui components, Base UI primitives, and `@ui-sdk/*`.
- Export components directly via `./components/*`, hooks via `./hooks/*`, utilities via `./lib/*`, and styles via `./globals.css`. Do not add barrel files.
- Keep theme tokens and semantic color variables in `packages/ui/src/styles/globals.css` so apps never need raw color values. Motion durations, easing, and keyframes live there too.
- Use the shared `focus-ring`, `focus-ring-field`, `focus-ring-inset`, and `touch-target` utilities from `globals.css` instead of writing focus or touch styles per component. `touch-target` needs a positioned element and uses its `::before`.
- Raise only what people press or what moves. Use the `--button-*` tokens for filled buttons and the `--raised-*` tokens for `outline` buttons and selected items. Write them as `shadow-(--raised-shadow)`, so `shadow-none` can still remove them, and keep the inner glow away from the label (see `docs/decision/0008-raised-button-style.md`).
- Use the `--sb-*` values from the `sidebar-tokens` utility for sidebar sizes and positions instead of fixed values (see `docs/decision/0007-sidebar-layout-tokens.md`).
- Components are intentionally customized (see `docs/decision/0003-customized-ui-design-system.md`), with sizes from the shadcn/ui Nova style (see `docs/decision/0006-nova-component-sizes.md`). When updating one from shadcn/ui, merge the changes instead of overwriting the file.
- `oxlint.config.ts` and `.oxfmtrc.json` ignore `packages/ui/src/**` to avoid lint and formatting churn in shadcn-based components; do not extend that ignore pattern to `apps/*`.

## `tooling/oxlint`

- Custom lint rules live in `tooling/oxlint/rules/` and are registered in `tooling/oxlint/plugin.mjs`.
- Keep rules deterministic and scoped to real repo invariants. Avoid adding project-specific exceptions in `oxlint.config.ts` without a clear reason.
