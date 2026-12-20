import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Button } from "@monorepo/ui/components/button";
import { TaskRequestError } from "@/modules/tasks/api";
import { queryClient } from "@/query-client";
import { taskQuery } from "@/modules/tasks/queries";

export const Route = createFileRoute("/_authenticated/tasks/$taskId")({
  errorComponent: function TaskError({ error }) {
    const router = useRouter();
    const missing = error instanceof TaskRequestError && error.status === 404;

    return (
      <div className="flex flex-col items-start gap-4 p-4 sm:p-6">
        <p role="alert">{missing ? "Task not found." : "Could not load this task."}</p>
        <div className="flex gap-2">
          <Button variant="outline" render={<Link from={Route.fullPath} to="/tasks" search />}>
            Back to tasks
          </Button>
          {!missing && <Button onClick={() => void router.invalidate()}>Retry</Button>}
        </div>
      </div>
    );
  },
  beforeLoad: async ({ params }) => {
    const task = await queryClient.ensureQueryData(taskQuery(params.taskId));

    return { breadcrumb: task.title };
  },
});
