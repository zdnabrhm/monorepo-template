import { queryOptions } from "@tanstack/react-query";
import { getTask, getTaskCounts, listTasks } from "./api";
import type { TaskListParams } from "./types";

export const taskKeys = {
  lists: ["tasks", "list"] as const,
  pages: ["tasks", "list", "page"] as const,
  list: (params: TaskListParams) => [...taskKeys.pages, params] as const,
  counts: ["tasks", "list", "counts"] as const,
  detail: (id: string) => ["tasks", id] as const,
};

export function tasksQuery(params: TaskListParams) {
  return queryOptions({ queryKey: taskKeys.list(params), queryFn: () => listTasks(params) });
}

export function taskCountsQuery() {
  return queryOptions({ queryKey: taskKeys.counts, queryFn: getTaskCounts });
}

export function taskQuery(id: string) {
  return queryOptions({ queryKey: taskKeys.detail(id), queryFn: () => getTask(id) });
}
