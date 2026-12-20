import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { PendingLabel } from "@/components/pending-label";
import { Button } from "@monorepo/ui/components/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@monorepo/ui/components/alert-dialog";
import { deleteTask } from "@/modules/tasks/api";
import { TaskStatusBadge } from "@/modules/tasks/components/task-status-badge";
import { taskKeys, taskQuery } from "@/modules/tasks/queries";
import type { Task } from "@/modules/tasks/types";

export const Route = createFileRoute("/_authenticated/tasks/$taskId/")({
  component: TaskDetailPage,
});

function TaskDetailPage() {
  const { taskId } = Route.useParams();
  const task = useQuery(taskQuery(taskId));

  return (
    <div className="flex min-w-0 flex-1 justify-center p-4 sm:p-6">
      {task.isPending ? (
        <p className="text-sm text-muted-foreground">Loading task...</p>
      ) : task.isError ? (
        <div role="alert" className="flex items-center gap-3 text-sm text-destructive">
          <span>{task.error.message}</span>
          <Button variant="outline" size="sm" onClick={() => void task.refetch()}>
            Retry
          </Button>
        </div>
      ) : (
        <TaskDetail task={task.data} />
      )}
    </div>
  );
}

function TaskDetail({ task }: { task: Task }) {
  const search = Route.useSearch();
  const queryClient = useQueryClient();
  const navigate = Route.useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [deleteError, setDeleteError] = useState<string>();

  const remove = useMutation({
    mutationFn: () => deleteTask(task.id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taskKeys.lists });
      await navigate({ to: "/tasks", search });
      queryClient.removeQueries({ queryKey: taskKeys.detail(task.id) });
    },
  });

  async function confirmDelete() {
    setDeleteError(undefined);

    try {
      await remove.mutateAsync();
      setConfirming(false);
    } catch (error) {
      setDeleteError(error instanceof Error ? error.message : "Could not delete task.");
    }
  }

  return (
    <div className="w-full max-w-2xl min-w-0 space-y-8 wrap-anywhere">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h1 className="text-2xl font-semibold">{task.title}</h1>
          <TaskStatusBadge status={task.status} />
        </div>
        <div className="flex shrink-0 gap-2">
          <Button
            render={<Link to="/tasks/$taskId/edit" params={{ taskId: task.id }} search={search} />}
          >
            Edit
          </Button>
          <Button variant="destructive" onClick={() => setConfirming(true)}>
            Delete
          </Button>
        </div>
      </div>
      <section className="space-y-2" aria-labelledby="task-description-heading">
        <h2 id="task-description-heading" className="text-sm font-medium text-muted-foreground">
          Description
        </h2>
        <p className="text-sm leading-6 whitespace-pre-wrap">
          {task.description || <span className="text-muted-foreground">No description</span>}
        </p>
      </section>
      <dl className="grid gap-4 border-t pt-4 sm:grid-cols-2">
        <div className="grid gap-1">
          <dt className="text-sm font-medium text-muted-foreground">Created</dt>
          <dd className="text-sm">{new Date(task.createdAt).toLocaleString()}</dd>
        </div>
        <div className="grid gap-1">
          <dt className="text-sm font-medium text-muted-foreground">Updated</dt>
          <dd className="text-sm">{new Date(task.updatedAt).toLocaleString()}</dd>
        </div>
      </dl>
      <AlertDialog
        open={confirming}
        onOpenChange={(open) => {
          if (!open && !remove.isPending) {
            setConfirming(false);
            setDeleteError(undefined);
          }
        }}
      >
        <AlertDialogContent className="max-h-11/12 overflow-y-auto">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete task?</AlertDialogTitle>
            <AlertDialogDescription>
              <span className="wrap-anywhere">
                This will permanently delete &ldquo;{task.title}&rdquo;.
              </span>
            </AlertDialogDescription>
          </AlertDialogHeader>
          {deleteError && (
            <p className="text-sm text-destructive" role="alert">
              {deleteError}
            </p>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={remove.isPending}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              aria-busy={remove.isPending}
              disabled={remove.isPending}
              onClick={() => void confirmDelete()}
            >
              <PendingLabel pending={remove.isPending}>Delete</PendingLabel>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
