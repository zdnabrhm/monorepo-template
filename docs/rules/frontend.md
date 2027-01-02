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
- Use `text-link` for links and `text-error` for error text. `primary` and `destructive` are fill colors and are too dark for text in dark mode.
- Wrap signed-in pages in `Page` and `PageHeader` from `src/components/page.tsx` for shared spacing, widths, and entrance motion.
- Add new shared components and variants to the matching section in `src/modules/design-system/components/`. Add a new section to the `sections` list in `src/routes/design-system.tsx`. Show hover, focus, and pressed states with `StateGrid`. The page is public in every environment, so do not show private data on it.
- Use `motion-safe:` for new animations, except loading indicators. Animate a change once, where it happened. Do not animate filtering, sorting, or counting.
- Use `text-2xl` for page titles, `text-xl` for panel titles, `text-base` for dialog titles, `text-sm` for body text, section titles, controls, and navigation, and `text-xs` for statuses, dates, and counts. Do not go below 12px.
- Give a top bar next to a sidebar `box-content h-sidebar-band` so it lines up with the sidebar header. Start each sidebar row with one 16px icon or avatar, followed by a one-line label.
- Keep the top bar and full-width pages (lists, tables, dashboards) aligned with the left edge. Center narrow single-column pages (`Page width="form"`) inside the main pane.
- Keep text contrast at 4.5:1 or higher, and control outlines and focus rings at 3:1 or higher. Outline form controls with `border-control`, and use `border-input` only for decorative outlines.
- Use the same visible control size for mouse and touch. Give interactive elements a hit area of at least 24px. On touch screens, extend it to 44px with `touch-target` where it does not overlap a neighbor. Text fields stay at 32px, and sidebar rows grow from 32px to 44px on touch (see `docs/decision/0006-nova-component-sizes.md`). Actions shown on hover must also appear on keyboard focus and stay reachable on touch.
- Show a metric with its scope, and link it to exactly the records it counts. Keep dashboard lists short, with one link to the full list.
- Start action labels with a verb. Omit what the context already says.
- Use `@phosphor-icons/react` for icons and `@tanstack/react-form` / `@tanstack/react-table` for forms and tables.
