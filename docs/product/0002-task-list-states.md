# 0002: Task list states

- **Date:** 2026-12-20
- **Status:** Accepted
- **Related:** [Tasks CRUD](./0001-tasks-crud.md)

## Behavior

- Show the table structure on first load. While a new page, sort, search, or filter loads, keep the previous rows visible and prevent opening stale results.
- Distinguish an empty task list from a search or status filter with no matches. Clearing filters resets search, status, and page while preserving the sort order and page size.
- Preserve list parameters when navigating through breadcrumbs. If the requested page no longer exists, replace it with the last available page, or page one for an empty list.
- Show the total with correct singular or plural wording. Show pagination controls only when there is more than one page.
- Keep all sortable columns available on phones. Long titles may be shortened in the list and breadcrumbs. Show the full title and description on the detail page.
