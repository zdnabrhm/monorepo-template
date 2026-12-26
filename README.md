# Monorepo Template

Full-stack TypeScript monorepo template using Hono, Drizzle (PostgreSQL), Better Auth, React, TanStack Router/Query/Form/Table, and shadcn/ui. Includes a signed-in task CRUD example at `/tasks`.

## Quick start

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create `.env` from `.env.example`:

   ```bash
   cp .env.example .env
   ```

3. Start PostgreSQL and run migrations:

   ```bash
   pnpm db:up
   pnpm db:migrate
   ```

4. Start the development servers:

   ```bash
   pnpm dev
   ```

Open `/design-system` to see and try the colors, type sizes, components, and motion.

## Replace the name and logo

- Logo: replace the path in `apps/platform/src/components/product-mark.tsx` and `apps/platform/public/favicon.svg`
- Name: replace "Monorepo" in `apps/platform/index.html`, `apps/platform/src/components/app-sidebar.tsx`, and `apps/platform/src/modules/auth/components/login-form.tsx`, then update the sign-in heading in `e2e/`

## Common commands

- `pnpm dev`: run API and platform dev servers
- `pnpm build`: build all workspaces
- `pnpm format` / `pnpm format:fix`: check or fix formatting with Oxfmt
- `pnpm lint` / `pnpm lint:fix`: run Oxlint
- `pnpm typecheck`: typecheck all workspaces
- `pnpm db:generate` / `pnpm db:migrate`: generate and apply Drizzle migrations

## Documentation

- `AGENTS.md`: constraints and documentation workflow for contributors and agents
- `docs/rules/`: architecture, backend, frontend, and package rules
- `docs/decision/`: engineering decision records (ADRs)
- `docs/product/`: product decisions
