import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { useNavigate } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { Page, PageHeader } from "@/components/page";
import { PendingLabel } from "@/components/pending-label";
import { Button } from "@monorepo/ui/components/button";
import { Field, FieldError, FieldLabel } from "@monorepo/ui/components/field";
import { Input } from "@monorepo/ui/components/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@monorepo/ui/components/select";
import { Textarea } from "@monorepo/ui/components/textarea";
import { createTask, updateTask } from "../api";
import { taskKeys } from "../queries";
import { taskListSearchSchema, taskStatusSchema } from "../schema";
import type { Task, TaskInput } from "../types";

const taskSchema = z.object({
  title: z.string().trim().min(1, "Enter a title.").max(200, "Use 200 characters or fewer."),
  description: z.string().max(2000, "Use 2,000 characters or fewer."),
  status: taskStatusSchema,
});

const statusOptions = [
  { label: "To do", value: "todo" },
  { label: "In progress", value: "in_progress" },
  { label: "Done", value: "done" },
];

export function TaskForm({ task }: { task?: Task }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [error, setError] = useState<string>();

  const save = useMutation({
    mutationFn: (input: TaskInput) => (task ? updateTask(task.id, input) : createTask(input)),
    onSuccess: async (saved) => {
      queryClient.setQueryData(taskKeys.detail(saved.id), saved);
      await queryClient.invalidateQueries({ queryKey: taskKeys.lists });
      await navigate({
        to: "/tasks",
        search: (previous) => taskListSearchSchema.parse(previous),
        state: task ? {} : { createdTaskId: saved.id },
      });
    },
  });

  const form = useForm({
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
      status: task?.status ?? taskStatusSchema.enum.todo,
    },
    validators: { onSubmit: taskSchema },
    onSubmit: async ({ value }) => {
      setError(undefined);

      try {
        await save.mutateAsync({ ...value, title: value.title.trim() });
      } catch (error_) {
        setError(error_ instanceof Error ? error_.message : "Could not save task.");
      }
    },
  });

  return (
    <Page width="form">
      <PageHeader title={task ? "Edit task" : "New task"} />
      <form
        className="grid grid-cols-1 gap-5"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void form.handleSubmit();
        }}
      >
        <form.Field name="title">
          {(field) => {
            const invalid = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={invalid}>
                <FieldLabel htmlFor={field.name}>Title</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  required
                  onBlur={field.handleBlur}
                  aria-describedby={invalid ? "title-error" : undefined}
                  value={field.state.value}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={invalid}
                />
                {invalid && <FieldError id="title-error" errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
        <form.Field name="description">
          {(field) => {
            const invalid = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={invalid}>
                <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                <Textarea
                  className="max-h-64"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={invalid}
                  aria-describedby={invalid ? "description-error" : undefined}
                />
                {invalid && <FieldError id="description-error" errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        </form.Field>
        <form.Field name="status">
          {(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Status</FieldLabel>
              <Select
                items={statusOptions}
                value={field.state.value}
                onValueChange={(value) => field.handleChange(taskStatusSchema.parse(value))}
              >
                <SelectTrigger id={field.name} className="w-full" onBlur={field.handleBlur}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          )}
        </form.Field>
        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(submitting) => (
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                disabled={submitting}
                variant="outline"
                onClick={() =>
                  void navigate(
                    task
                      ? {
                          to: "/tasks/$taskId",
                          params: { taskId: task.id },
                          search: (previous) => taskListSearchSchema.parse(previous),
                        }
                      : {
                          to: "/tasks",
                          search: (previous) => taskListSearchSchema.parse(previous),
                        },
                  )
                }
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submitting} aria-busy={submitting}>
                <PendingLabel pending={submitting}>Save task</PendingLabel>
              </Button>
            </div>
          )}
        </form.Subscribe>
      </form>
    </Page>
  );
}
