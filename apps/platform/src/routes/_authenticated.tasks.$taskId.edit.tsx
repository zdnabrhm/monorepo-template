import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@monorepo/ui/components/button";
import { TaskForm } from "@/modules/tasks/components/task-form";
import { taskQuery } from "@/modules/tasks/queries";

export const Route = createFileRoute("/_authenticated/tasks/$taskId/edit")({
  beforeLoad: () => ({ breadcrumb: "Edit" }),
  component: EditTaskPage,
});

function EditTaskPage() {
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
        <TaskForm task={task.data} />
      )}
    </div>
  );
}
