import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { z } from "zod";

import { db } from "../src/db.js";
import { env } from "../src/env.js";
import { apiRequest, createAuthenticatedUser } from "./helpers/auth.js";
import { resetTestDatabase } from "./helpers/test-db.js";

const taskSchema = z.object({
  id: z.uuid(),
  userId: z.uuid(),
  title: z.string(),
  description: z.string().nullable(),
  status: z.enum(["todo", "in_progress", "done"]),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

const taskListSchema = z.object({
  items: z.array(taskSchema),
  total: z.number().int(),
  page: z.number().int(),
  pageSize: z.number().int(),
});

const errorResponseSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    issues: z
      .array(
        z.object({
          path: z.array(z.string()),
          message: z.string(),
        }),
      )
      .optional(),
  }),
});

describe("tasks API", () => {
  beforeEach(async () => {
    await resetTestDatabase(env.DATABASE_URL);
  });

  afterAll(async () => {
    await db.$client.end();
  });

  it("rejects unauthenticated requests with 401 error contract", async () => {
    const response = await apiRequest("/api/tasks");

    expect(response.status).toBe(401);
    expect(errorResponseSchema.parse(await response.json())).toEqual({
      error: {
        code: "UNAUTHORIZED",
        message: "Sign in to continue.",
      },
    });
  });

  it("returns 404 error contract for unknown routes", async () => {
    const response = await apiRequest("/api/does-not-exist");

    expect(response.status).toBe(404);
    expect(errorResponseSchema.parse(await response.json())).toEqual({
      error: {
        code: "NOT_FOUND",
        message: "Route not found.",
      },
    });
  });

  it("creates, reads, updates, and deletes a task for the signed-in user", async () => {
    const alice = await createAuthenticatedUser({
      name: "Alice",
      email: "alice@example.com",
      password: "password123",
    });

    const createResponse = await apiRequest("/api/tasks", {
      method: "POST",
      cookie: alice.cookie,
      json: {
        title: "  Write integration tests  ",
        description: "Cover the HTTP and Postgres seam.",
      },
    });

    expect(createResponse.status).toBe(201);
    const created = taskSchema.parse(await createResponse.json());

    expect(created.title).toBe("Write integration tests");
    expect(created.description).toBe("Cover the HTTP and Postgres seam.");
    expect(created.status).toBe("todo");
    expect(created.userId).toBe(alice.user.id);

    const getResponse = await apiRequest(`/api/tasks/${created.id}`, {
      cookie: alice.cookie,
    });

    expect(getResponse.status).toBe(200);
    expect(taskSchema.parse(await getResponse.json())).toEqual(created);

    const patchResponse = await apiRequest(`/api/tasks/${created.id}`, {
      method: "PATCH",
      cookie: alice.cookie,
      json: {
        status: "in_progress",
        title: "Ship integration tests",
      },
    });

    expect(patchResponse.status).toBe(200);
    const updated = taskSchema.parse(await patchResponse.json());

    expect(updated.title).toBe("Ship integration tests");
    expect(updated.status).toBe("in_progress");
    expect(updated.description).toBe("Cover the HTTP and Postgres seam.");
    expect(new Date(updated.updatedAt).getTime()).toBeGreaterThanOrEqual(
      new Date(created.updatedAt).getTime(),
    );

    const deleteResponse = await apiRequest(`/api/tasks/${created.id}`, {
      method: "DELETE",
      cookie: alice.cookie,
    });

    expect(deleteResponse.status).toBe(204);

    const afterDelete = await apiRequest(`/api/tasks/${created.id}`, {
      cookie: alice.cookie,
    });

    expect(afterDelete.status).toBe(404);
    expect(errorResponseSchema.parse(await afterDelete.json())).toEqual({
      error: {
        code: "NOT_FOUND",
        message: "Task not found.",
      },
    });
  });

  it("isolates tasks across users for list, get, update, and delete", async () => {
    const alice = await createAuthenticatedUser({
      name: "Alice",
      email: "alice@example.com",
      password: "password123",
    });
    const bob = await createAuthenticatedUser({
      name: "Bob",
      email: "bob@example.com",
      password: "password123",
    });

    const createResponse = await apiRequest("/api/tasks", {
      method: "POST",
      cookie: alice.cookie,
      json: { title: "Alice private task" },
    });
    const aliceTask = taskSchema.parse(await createResponse.json());

    const bobList = await apiRequest("/api/tasks", { cookie: bob.cookie });

    expect(bobList.status).toBe(200);
    expect(taskListSchema.parse(await bobList.json())).toEqual({
      items: [],
      total: 0,
      page: 1,
      pageSize: 10,
    });

    const bobGet = await apiRequest(`/api/tasks/${aliceTask.id}`, { cookie: bob.cookie });

    expect(bobGet.status).toBe(404);

    const bobPatch = await apiRequest(`/api/tasks/${aliceTask.id}`, {
      method: "PATCH",
      cookie: bob.cookie,
      json: { title: "Tampered" },
    });

    expect(bobPatch.status).toBe(404);

    const bobDelete = await apiRequest(`/api/tasks/${aliceTask.id}`, {
      method: "DELETE",
      cookie: bob.cookie,
    });

    expect(bobDelete.status).toBe(404);

    const aliceCheck = await apiRequest(`/api/tasks/${aliceTask.id}`, { cookie: alice.cookie });

    expect(aliceCheck.status).toBe(200);
    const intact = taskSchema.parse(await aliceCheck.json());

    expect(intact.title).toBe("Alice private task");
  });

  it("returns 400 validation errors with issue paths for invalid inputs", async () => {
    const alice = await createAuthenticatedUser({
      name: "Alice",
      email: "alice@example.com",
      password: "password123",
    });

    const emptyTitle = await apiRequest("/api/tasks", {
      method: "POST",
      cookie: alice.cookie,
      json: { title: "   " },
    });

    expect(emptyTitle.status).toBe(400);
    const emptyTitleBody = errorResponseSchema.parse(await emptyTitle.json());

    expect(emptyTitleBody.error.code).toBe("VALIDATION_ERROR");
    expect(emptyTitleBody.error.issues?.[0]?.path).toEqual(["title"]);

    const invalidId = await apiRequest("/api/tasks/not-a-uuid", {
      cookie: alice.cookie,
    });

    expect(invalidId.status).toBe(400);
    const invalidIdBody = errorResponseSchema.parse(await invalidId.json());

    expect(invalidIdBody.error.code).toBe("VALIDATION_ERROR");
    expect(invalidIdBody.error.issues?.[0]?.path).toEqual(["id"]);

    const createdResponse = await apiRequest("/api/tasks", {
      method: "POST",
      cookie: alice.cookie,
      json: { title: "Valid task" },
    });
    const created = taskSchema.parse(await createdResponse.json());

    const emptyPatch = await apiRequest(`/api/tasks/${created.id}`, {
      method: "PATCH",
      cookie: alice.cookie,
      json: {},
    });

    expect(emptyPatch.status).toBe(400);
    const emptyPatchBody = errorResponseSchema.parse(await emptyPatch.json());

    expect(emptyPatchBody.error.code).toBe("VALIDATION_ERROR");

    const badPagination = await apiRequest("/api/tasks?page=0&pageSize=101", {
      cookie: alice.cookie,
    });

    expect(badPagination.status).toBe(400);
    const badPaginationBody = errorResponseSchema.parse(await badPagination.json());

    expect(badPaginationBody.error.code).toBe("VALIDATION_ERROR");
  });

  it("filters by status and escapes SQL wildcards in case-insensitive title search", async () => {
    const alice = await createAuthenticatedUser({
      name: "Alice",
      email: "alice@example.com",
      password: "password123",
    });

    await apiRequest("/api/tasks", {
      method: "POST",
      cookie: alice.cookie,
      json: { title: "100% test coverage", status: "done" },
    });
    await apiRequest("/api/tasks", {
      method: "POST",
      cookie: alice.cookie,
      json: { title: "1000 tasks backlog", status: "done" },
    });
    await apiRequest("/api/tasks", {
      method: "POST",
      cookie: alice.cookie,
      json: { title: "Fix user_id bug", status: "in_progress" },
    });
    await apiRequest("/api/tasks", {
      method: "POST",
      cookie: alice.cookie,
      json: { title: "Fix userXid typo", status: "in_progress" },
    });

    const percentSearch = await apiRequest("/api/tasks?search=100%25&status=done", {
      cookie: alice.cookie,
    });

    expect(percentSearch.status).toBe(200);
    const percentBody = taskListSchema.parse(await percentSearch.json());

    expect(percentBody.total).toBe(1);
    expect(percentBody.items.map((item) => item.title)).toEqual(["100% test coverage"]);

    const underscoreSearch = await apiRequest("/api/tasks?search=USER_ID&status=in_progress", {
      cookie: alice.cookie,
    });

    expect(underscoreSearch.status).toBe(200);
    const underscoreBody = taskListSchema.parse(await underscoreSearch.json());

    expect(underscoreBody.total).toBe(1);
    expect(underscoreBody.items.map((item) => item.title)).toEqual(["Fix user_id bug"]);
  });

  it("counts each status for the signed-in user and includes empty statuses", async () => {
    const unauthenticated = await apiRequest("/api/tasks/counts");

    expect(unauthenticated.status).toBe(401);

    const alice = await createAuthenticatedUser({
      name: "Alice",
      email: "alice@example.com",
      password: "password123",
    });
    const bob = await createAuthenticatedUser({
      name: "Bob",
      email: "bob@example.com",
      password: "password123",
    });

    for (const status of ["todo", "todo", "done"]) {
      await apiRequest("/api/tasks", {
        method: "POST",
        cookie: alice.cookie,
        json: { title: "Alice task", status },
      });
    }

    const aliceCounts = await apiRequest("/api/tasks/counts", { cookie: alice.cookie });

    expect(aliceCounts.status).toBe(200);
    expect(await aliceCounts.json()).toEqual({ todo: 2, in_progress: 0, done: 1 });

    const bobCounts = await apiRequest("/api/tasks/counts", { cookie: bob.cookie });

    expect(await bobCounts.json()).toEqual({ todo: 0, in_progress: 0, done: 0 });
  });

  it("sorts and paginates tasks with accurate totals", async () => {
    const alice = await createAuthenticatedUser({
      name: "Alice",
      email: "alice@example.com",
      password: "password123",
    });

    for (const title of ["Charlie", "Alpha", "Bravo"]) {
      await apiRequest("/api/tasks", {
        method: "POST",
        cookie: alice.cookie,
        json: { title },
      });
    }

    const page1 = await apiRequest("/api/tasks?sort=title&order=asc&page=1&pageSize=2", {
      cookie: alice.cookie,
    });

    expect(page1.status).toBe(200);
    const page1Body = taskListSchema.parse(await page1.json());

    expect(page1Body.total).toBe(3);
    expect(page1Body.page).toBe(1);
    expect(page1Body.pageSize).toBe(2);
    expect(page1Body.items.map((item) => item.title)).toEqual(["Alpha", "Bravo"]);

    const page2 = await apiRequest("/api/tasks?sort=title&order=asc&page=2&pageSize=2", {
      cookie: alice.cookie,
    });

    expect(page2.status).toBe(200);
    const page2Body = taskListSchema.parse(await page2.json());

    expect(page2Body.total).toBe(3);
    expect(page2Body.items.map((item) => item.title)).toEqual(["Charlie"]);
  });
});
