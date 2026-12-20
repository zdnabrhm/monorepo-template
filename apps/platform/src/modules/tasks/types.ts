import type { z } from "zod";
import type { getTask } from "./api";
import type { taskListSearchSchema, taskStatusSchema } from "./schema";

export type TaskStatus = z.infer<typeof taskStatusSchema>;

export type Task = Awaited<ReturnType<typeof getTask>>;

export type TaskInput = {
  title: string;
  description?: string;
  status: TaskStatus;
};

export type TaskListParams = z.infer<typeof taskListSearchSchema>;
