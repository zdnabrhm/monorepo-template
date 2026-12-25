import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { resetTestDatabase, resolveTestDatabaseUrl } from "./helpers/test-db";

const testDatabaseUrl = resolveTestDatabaseUrl();

async function signUp(page: Page, user: { name: string; email: string; password: string }) {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page.getByRole("heading", { name: "Create an account" })).toBeVisible();

  await page.getByLabel("Name").fill(user.name);
  await page.getByLabel("Email").fill(user.email);
  await page.getByLabel("Password").fill(user.password);
  await page.getByRole("button", { name: "Sign up" }).click();

  await expect(page).not.toHaveURL(/\/login$/);
}

test.beforeEach(async () => {
  await resetTestDatabase(testDatabaseUrl);
});

test("redirects unauthenticated visitors to login and keeps session across reloads", async ({
  page,
}) => {
  await page.goto("/tasks");
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();

  await signUp(page, {
    name: "Alice",
    email: "alice@example.com",
    password: "password123",
  });

  await page.goto("/tasks");
  await expect(page.getByRole("heading", { name: "Tasks" })).toBeVisible();

  await page.reload();
  await expect(page).toHaveURL(/\/tasks/);
  await expect(page.getByRole("heading", { name: "Tasks" })).toBeVisible();
});

test("creates, searches, navigates via breadcrumbs, edits, and deletes a task", async ({
  page,
}) => {
  await signUp(page, {
    name: "Alice",
    email: "alice@example.com",
    password: "password123",
  });

  await page.goto("/tasks");
  await expect(page.getByText("No tasks yet.")).toBeVisible();

  await page.getByRole("link", { name: "New task" }).click();
  await page.getByLabel("Title").fill("Prepare release notes");
  await page.getByLabel("Description").fill("Draft summary for v1");
  await page.getByRole("button", { name: "Save task" }).click();

  await expect(page.getByRole("link", { name: "Prepare release notes" })).toBeVisible();
  await expect(page.getByText("1 task")).toBeVisible();

  await page.getByRole("link", { name: "New task" }).click();
  await page.getByLabel("Title").fill("Fix login redirect");
  await page.getByLabel("Status").click();
  await page.getByRole("option", { name: "In progress" }).click();
  await page.getByRole("button", { name: "Save task" }).click();

  await expect(page.getByRole("link", { name: "Fix login redirect" })).toBeVisible();
  await expect(page.getByText("2 tasks")).toBeVisible();

  await page.getByRole("searchbox", { name: "Search tasks" }).fill("Fix");
  await expect(page).toHaveURL(/search=Fix/);
  await expect(page.getByRole("link", { name: "Fix login redirect" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Prepare release notes" })).toBeHidden();

  await page.getByRole("link", { name: "Fix login redirect" }).click();
  await expect(page.getByRole("heading", { name: "Fix login redirect" })).toBeVisible();

  await page
    .getByRole("navigation", { name: "breadcrumb" })
    .getByRole("link", { name: "Tasks" })
    .click();
  await expect(page).toHaveURL(/search=Fix/);
  await expect(page.getByRole("link", { name: "Fix login redirect" })).toBeVisible();

  await page.getByRole("link", { name: "Fix login redirect" }).click();
  await page.getByRole("link", { name: "Edit" }).click();
  await page.getByLabel("Title").fill("Fix login redirect flow");
  await page.getByRole("button", { name: "Save task" }).click();

  await expect(page.getByRole("link", { name: "Fix login redirect flow" })).toBeVisible();

  await page.getByRole("link", { name: "Fix login redirect flow" }).click();
  await page.getByRole("button", { name: "Delete" }).click();

  const dialog = page.getByRole("alertdialog");
  await expect(dialog.getByText("Delete task?")).toBeVisible();
  await dialog.getByRole("button", { name: "Delete" }).click();

  await expect(page.getByText("No tasks match these filters.")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByRole("link", { name: "Prepare release notes" })).toBeVisible();
});

test("completes a task from a filtered list and updates the dashboard counts", async ({ page }) => {
  await signUp(page, {
    name: "Alice",
    email: "alice@example.com",
    password: "password123",
  });

  await page.getByRole("link", { name: "New task" }).click();
  await page.getByLabel("Title").fill("Water the plants");
  await page.getByRole("button", { name: "Save task" }).click();

  await page.getByRole("group", { name: "Filter by status" }).getByText("To do").click();
  await expect(page).toHaveURL(/status=todo/);

  const checkbox = page.getByRole("checkbox", { name: "Complete Water the plants" });
  await checkbox.click();
  await expect(checkbox).toBeChecked();
  await expect(page).toHaveURL(/\/tasks\?/);

  await page.getByRole("link", { name: "Dashboard" }).click();
  await expect(page.getByRole("link", { name: "To do 0" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Done 1" })).toBeVisible();

  await page.getByRole("link", { name: "Done 1" }).click();
  await expect(page.getByRole("heading", { name: "Tasks", exact: true })).toBeVisible();
  await expect(checkbox).toBeChecked();

  await page.getByRole("link", { name: "Dashboard" }).click();
  await page.getByRole("link", { name: "View all tasks" }).click();
  await expect(page).toHaveURL(/status=all/);
  await expect(checkbox).toBeChecked();
});

test("does not animate the list when the status filter changes", async ({ page }) => {
  await signUp(page, {
    name: "Alice",
    email: "alice@example.com",
    password: "password123",
  });

  await page.getByRole("link", { name: "New task" }).click();
  await page.getByLabel("Title").fill("Water the plants");
  await page.getByRole("button", { name: "Save task" }).click();

  const checkbox = page.getByRole("checkbox", { name: "Complete Water the plants" });
  await checkbox.click();
  await expect(checkbox).toBeChecked();

  await page.emulateMedia({ reducedMotion: "no-preference" });

  const runningAnimations = () =>
    page.evaluate(
      () => document.getAnimations().filter((animation) => "animationName" in animation).length,
    );
  await expect.poll(runningAnimations).toBe(0);

  await page.evaluate(() => {
    document.addEventListener("animationstart", (event) => {
      if (event.animationName === "spin") {
        return;
      }

      document.body.dataset.animations = `${document.body.dataset.animations ?? ""} ${event.animationName}`;
    });
  });

  const filter = page.getByRole("group", { name: "Filter by status" });
  await filter.getByText("To do").click();
  await expect(page.getByText("No tasks match these filters.")).toBeVisible();
  await filter.getByText("Done").click();
  await expect(checkbox).toBeChecked();

  await expect.poll(runningAnimations).toBe(0);
  await expect(page.locator("body")).not.toHaveAttribute("data-animations");
});

test("restores a task when completing it fails", async ({ page }) => {
  await signUp(page, {
    name: "Alice",
    email: "alice@example.com",
    password: "password123",
  });

  await page.getByRole("link", { name: "New task" }).click();
  await page.getByLabel("Title").fill("Water the plants");
  await page.getByRole("button", { name: "Save task" }).click();

  await page.route("**/tasks/*", (route) =>
    route.request().method() === "PATCH" ? route.abort() : route.continue(),
  );

  const checkbox = page.getByRole("checkbox", { name: "Complete Water the plants" });
  await checkbox.click();
  await expect(page.getByRole("region").getByText(/fetch/i)).toBeVisible();
  await expect(checkbox).not.toBeChecked();
});

test("keeps the chosen theme after a reload", async ({ page }) => {
  await signUp(page, {
    name: "Alice",
    email: "alice@example.com",
    password: "password123",
  });

  const root = page.locator("html");
  await expect(root).not.toHaveClass(/dark/);

  await page.getByRole("button", { name: /alice@example\.com/ }).click();
  await page.getByRole("menuitemradio", { name: "Dark" }).click();
  await expect(root).toHaveClass(/dark/);

  await page.reload();
  await expect(root).toHaveClass(/dark/);
});
