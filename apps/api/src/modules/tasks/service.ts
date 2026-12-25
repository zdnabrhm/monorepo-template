import { task } from "@monorepo/db/schema/task";
import { and, asc, count, desc, eq, ilike } from "drizzle-orm";

import { db } from "../../db.js";
import type { CreateTaskInput, ListTasksQuery, UpdateTaskInput } from "./schema.js";

export async function listTasks(userId: string, query: ListTasksQuery) {
  const { search, status, sort, order, page, pageSize } = query;

  const predicate = and(
    eq(task.userId, userId),
    status ? eq(task.status, status) : undefined,
    search ? ilike(task.title, `%${search.replaceAll(/[\\%_]/g, String.raw`\$&`)}%`) : undefined,
  );

  const sortColumns = { createdAt: task.createdAt, title: task.title, status: task.status };

  const sortBy = order === "asc" ? asc(sortColumns[sort]) : desc(sortColumns[sort]);

  const [items, [totalRow]] = await Promise.all([
    db
      .select()
      .from(task)
      .where(predicate)
      .orderBy(sortBy, desc(task.id))
      .limit(pageSize)
      .offset((page - 1) * pageSize),
    db.select({ value: count() }).from(task).where(predicate),
  ]);

  return { items, total: totalRow.value, page, pageSize };
}

export async function countTasks(userId: string) {
  const rows = await db
    .select({ status: task.status, value: count() })
    .from(task)
    .where(eq(task.userId, userId))
    .groupBy(task.status);

  const counts: Record<(typeof task.$inferSelect)["status"], number> = {
    todo: 0,
    in_progress: 0,
    done: 0,
  };

  for (const row of rows) {
    counts[row.status] = row.value;
  }

  return counts;
}

export async function getTask(userId: string, id: string) {
  const [item] = await db
    .select()
    .from(task)
    .where(and(eq(task.id, id), eq(task.userId, userId)));

  return item;
}

export async function createTask(userId: string, input: CreateTaskInput) {
  const [item] = await db
    .insert(task)
    .values({ ...input, userId })
    .returning();

  return item;
}

export async function updateTask(userId: string, id: string, input: UpdateTaskInput) {
  const [item] = await db
    .update(task)
    .set({ ...input, updatedAt: new Date() })
    .where(and(eq(task.id, id), eq(task.userId, userId)))
    .returning();

  return item;
}

export async function deleteTask(userId: string, id: string) {
  const [item] = await db
    .delete(task)
    .where(and(eq(task.id, id), eq(task.userId, userId)))
    .returning({ id: task.id });

  return !!item;
}
