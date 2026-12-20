# Monorepo Template

This template has a signed-in task CRUD example at `/tasks`.

## Project structure

```
.
├── apps/
│   ├── api/
│   │   └── src/
│   │       ├── app.ts                      # mounts CORS, Better Auth, and task routes
│   │       ├── db.ts                       # instantiates @monorepo/db with env.DATABASE_URL
│   │       ├── index.ts                    # @hono/node-server entrypoint
│   │       ├── env.ts
│   │       ├── lib/
│   │       │   └── errors.ts               # ApiError, validationError, handleError
│   │       └── modules/
│   │           ├── auth/
│   │           │   ├── auth.ts             # Better Auth config: Drizzle adapter, UUID v7 IDs, immediate unverified email changes
│   │           │   └── require-session.ts  # middleware: sets userId or throws 401
│   │           └── tasks/
│   │               ├── router.ts           # CRUD endpoints, zValidator on each route
│   │               ├── schema.ts           # Zod: list query, create/update bodies
│   │               └── service.ts          # Drizzle queries, scoped by userId
│   └── platform/
│       ├── index.html
│       ├── vite.config.ts
│       ├── tsr.config.json
│       └── src/
│           ├── main.tsx
│           ├── router.tsx
│           ├── query-client.ts
│           ├── env.ts
│           ├── components/                 # app shell
│           │   ├── app-sidebar.tsx
│           │   ├── breadcrumbs.tsx
│           │   └── nav-user.tsx
│           ├── modules/
│           │   ├── auth/
│           │   │   ├── auth-client.ts      # Better Auth React client
│           │   │   └── login-form.tsx
│           │   ├── settings/
│           │   │   └── components/
│           │   │       ├── settings-page.tsx        # profile, password sections
│           │   │       ├── profile-form.tsx         # authClient.changeEmail + updateUser, saves only changed fields
│           │   │       └── change-password-form.tsx # authClient.changePassword, revokes other sessions
│           │   └── tasks/
│           │       ├── api.ts              # typed Hono client from AppType, error parsing
│           │       ├── queries.ts          # TanStack Query keys and queryOptions
│           │       ├── schema.ts           # status enum, search schema, Task types
│           │       └── components/
│           │           ├── tasks-page.tsx      # list: filters, search, pagination
│           │           ├── tasks-table.tsx     # Base Data Table
│           │           ├── task-detail-page.tsx
│           │           ├── task-form.tsx       # shared by new and edit
│           │           ├── new-task-page.tsx
│           │           ├── edit-task-page.tsx
│           │           └── task-status-badge.tsx
│           └── routes/
│               ├── __root.tsx              # root layout, TanStack devtools
│               ├── login.tsx               # redirects to / when signed in
│               ├── _authenticated.tsx                      # session guard + sidebar layout
│               ├── _authenticated.index.tsx                # dashboard
│               ├── _authenticated.settings.tsx             # renders SettingsPage
│               ├── _authenticated.tasks.tsx                # validates search params via taskListSearchSchema
│               ├── _authenticated.tasks.index.tsx          # renders TasksPage
│               ├── _authenticated.tasks.new.tsx            # renders NewTaskPage
│               ├── _authenticated.tasks.$taskId.tsx        # prefetches task for breadcrumb
│               ├── _authenticated.tasks.$taskId.index.tsx  # renders TaskDetailPage
│               └── _authenticated.tasks.$taskId.edit.tsx   # renders EditTaskPage
├── packages/
│   ├── db/
│   │   ├── drizzle/                        # Drizzle migrations
│   │   ├── drizzle.config.ts
│   │   └── src/
│   │       ├── index.ts                    # createDb factory and Database type
│   │       ├── relations.ts                # Drizzle v2 relations
│   │       └── schema/
│   │           ├── auth.ts                 # user, session, account, verification tables
│   │           └── task.ts                 # task table, task_status enum
│   └── ui/
│       └── src/
│           ├── components/                 # shadcn/ui library (button, table, form, ...)
│           ├── hooks/
│           │   └── use-mobile.ts
│           ├── lib/
│           │   └── utils.ts
│           └── styles/
│               └── globals.css
└── tools/
    └── oxlint/
```

- Every task query in `apps/api` uses the current session's user ID. The TanStack Router routes in `apps/platform/src/routes` only connect the URL to the module.
- `apps/api/src/lib/errors.ts` defines the JSON error format for application routes: `{ "error": { "code": "...", "message": "..." } }`. Validation errors also include `issues`.
- Better Auth and task primary keys use UUID v7.

Run `pnpm db:up` and `pnpm db:migrate` before `pnpm dev`. The initial migration creates the Better Auth and task tables. Better Auth and task IDs use UUID v7.
