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
