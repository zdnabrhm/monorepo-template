import { z } from "zod";

export const taskStatusSchema = z.enum(["todo", "in_progress", "done"]);

export const taskFilterSchema = z.enum(["all", "todo", "in_progress", "done"]);

export const taskErrorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    issues: z
      .array(z.object({ path: z.array(z.union([z.string(), z.number()])), message: z.string() }))
      .optional(),
  }),
});

export const taskListSearchSchema = z.object({
  search: z.string().catch(""),
  status: taskFilterSchema.catch("all"),
  sort: z.enum(["createdAt", "title", "status"]).catch("createdAt"),
  order: z.enum(["asc", "desc"]).catch("desc"),
  page: z.coerce.number().int().positive().catch(1),
  pageSize: z.coerce.number().int().min(1).max(100).catch(10),
});

export const defaultTaskListParams = taskListSearchSchema.parse({});

export const statusLabels = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
} as const;
