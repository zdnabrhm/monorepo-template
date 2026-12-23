# 0003: Dashboard and quick completion

- **Date:** 2026-12-22
- **Status:** Accepted
- **Related:** [Tasks CRUD](./0001-tasks-crud.md), [Task list states](./0002-task-list-states.md)

## Behavior

- The dashboard shows the number of tasks in each status and the five most recent tasks. Each count opens the task list filtered by that status, and "View all tasks" opens the full list.
- A checkbox on each row marks a task as done. Clearing it sets the task back to "To do", even if it was in progress before.
- The change shows immediately. If saving fails, the row returns to its previous status and an error appears.
- A completed task stays visible in a filtered list until the list next reloads, so the row does not disappear under the pointer.
- The status filter shows all options at once instead of in a dropdown. The list changes without animation.
- Each status has its own icon and a text label, so color is never the only signal.
- After creating a task, its row is briefly highlighted if it is on the page shown.
- Users can choose a light, dark, or system theme from the user menu. The choice is saved in that browser only.

## Out of scope

- Opening task details in a side panel. Details stay on their own page.
- A command palette and undo messages.
