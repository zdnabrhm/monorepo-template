# 0001: Tasks CRUD

- **Date:** 2026-12-20
- **Status:** Accepted

## Goal

Provide a signed-in task management reference flow (`/tasks`) demonstrating end-to-end authentication, validation, search, filtering, sorting, pagination, and CRUD operations in the template.

## Scope

- **Access:** Authenticated users only. Unauthenticated visits redirect to `/login`. Every user sees and mutates only their own tasks.
- **Task fields:**
  - `title` (required, 1 to 200 characters, trimmed)
  - `description` (optional, up to 2000 characters)
  - `status` (`todo`, `in_progress`, `done`; defaults to `todo`)
  - `createdAt` and `updatedAt` timestamps
- **List view (`/tasks`):**
  - Search by title (debounced, URL-backed)
  - Filter by status (`all`, `todo`, `in_progress`, `done`)
  - Sort by `createdAt`, `title`, or `status` (`asc` or `desc`)
  - Offset pagination (`page`, `pageSize` 1 to 100, default 10)
  - All list parameters persist in the URL search params so list state survives navigation to detail, new, and edit views.
- **Detail, create, and edit views (`/tasks/new`, `/tasks/$taskId`, `/tasks/$taskId/edit`):**
  - Create a task and return to `/tasks` with list params preserved.
  - View task details, timestamps, and status badge, with breadcrumb showing the task title.
  - Edit an existing task using the shared form and return to `/tasks`.
  - Delete a task behind a confirmation dialog and return to `/tasks`.

## Out of scope

- Shared workspaces, task assignment, comments, due dates, and soft deletes.
- Real-time updates across tabs or devices.

## Notes

This feature is the template's reference example and can be removed once replaced by real application domains.
