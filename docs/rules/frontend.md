# Frontend rules (`apps/platform`)

## Directory layout

- `src/routes/`: flat TanStack Router file-based routes (`_authenticated.tasks.index.tsx`, `_authenticated.settings.tsx`, `login.tsx`, etc.). Routes own page composition, route config (`beforeLoad`, `validateSearch`), page state, and small page-only helpers.
- `src/modules/<module-name>/`: feature code grouped by domain:
  - `components/`: extracted domain components for the module (forms, tables, badges). Never put `*-page.tsx` wrappers here.
  - `hooks/`: reusable hooks for the module. Add only when a hook is genuinely shared.
  - `types.ts`: module TypeScript types, inferred from `schema.ts` and `api.ts` where possible.
  - `schema.ts`: runtime Zod schemas (search params, form validation, API error parsing) and display label maps.
  - `api.ts`: typed Hono RPC client (`hc<AppType>`) and request helpers.
  - `queries.ts`: TanStack Query key factories and `queryOptions` builders.
- `src/components/`: global app-shell components (sidebar, breadcrumbs, user nav, page layout).
- `src/theme.ts`: light, dark, and system theme state.
- `src/hooks/`: global reusable hooks.

## Routing and data fetching

- Keep route files flat under `src/routes/`. Do not edit `src/routeTree.gen.ts` by hand; regenerate it with Vite or `pnpm --filter @monorepo/platform generate-routes`.
- Use TanStack Router's inferred types (`Route.useParams()`, `Route.useSearch()`, `Route.useNavigate()`, `Route.useRouteContext()`) without manual type annotations or casts.
- Keep `defaultPreloadStaleTime: 0` in `src/router.tsx` so TanStack Query stays the source of truth for data freshness.
- Do not call React hooks inside `beforeLoad` or `loader`.
- Send credentials (`credentials: "include"`) on API requests and derive request/response types from `@monorepo/api/rpc`.

## UI and styling

- Import primitives from `@monorepo/ui/components/*`. Do not import `@ui-sdk/*`, `@shadcn/react`, or Base UI directly, or render raw native form primitives outside `packages/ui` (`zstack/no-base-ui-outside-ui`, `zstack/no-native-primitives`).
- Follow `@shadcn/lint` rules enforced by `oxlint.config.ts`: no raw colors, no arbitrary Tailwind values, no inline styles, no dynamic class construction, and only layout classes when customizing `@monorepo/ui` components (`shadcn/no-restyle`).
- Wrap signed-in pages in `Page` and `PageHeader` from `src/components/page.tsx` for shared spacing, widths, and entrance motion.
- Add new shared components and variants to `src/routes/design-system.tsx`. The page is available in development only.
- Use `motion-safe:` for new animations, except loading indicators.
- Use `@phosphor-icons/react` for icons and `@tanstack/react-form` / `@tanstack/react-table` for forms and tables.
