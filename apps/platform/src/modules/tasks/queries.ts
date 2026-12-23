import { queryOptions } from "@tanstack/react-query";
import { getTask, listTasks } from "./api";
import { defaultTaskListParams } from "./schema";
import type { TaskListParams, TaskStatus } from "./types";

export const taskKeys = {
  lists: ["tasks", "list"] as const,
  list: (params: TaskListParams) => [...taskKeys.lists, params] as const,
  counts: ["tasks", "list", "count"] as const,
  count: (status: TaskStatus) => [...taskKeys.counts, status] as const,
  detail: (id: string) => ["tasks", id] as const,
};

export function tasksQuery(params: TaskListParams) {
  return queryOptions({ queryKey: taskKeys.list(params), queryFn: () => listTasks(params) });
}

export function taskCountQuery(status: TaskStatus) {
  return queryOptions({
    queryKey: taskKeys.count(status),
    queryFn: () => listTasks({ ...defaultTaskListParams, status, pageSize: 1 }),
    select: (list) => list.total,
  });
}

export function taskQuery(id: string) {
  return queryOptions({ queryKey: taskKeys.detail(id), queryFn: () => getTask(id) });
}
