import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { PlusIcon } from "@phosphor-icons/react";
import { Button } from "@monorepo/ui/components/button";
import { Skeleton } from "@monorepo/ui/components/skeleton";

import { Page, PageHeader } from "@/components/page";
import { TaskStatus } from "@/modules/tasks/components/task-status";
import { TasksTable } from "@/modules/tasks/components/tasks-table";
import { taskCountsQuery, tasksQuery } from "@/modules/tasks/queries";
import { defaultTaskListParams, taskStatusSchema } from "@/modules/tasks/schema";

const recentParams = { ...defaultTaskListParams, pageSize: 5 };

export const Route = createFileRoute("/_authenticated/")({
  beforeLoad: () => ({ breadcrumb: "Dashboard" }),
  component: Dashboard,
});

function Dashboard() {
  const { session } = Route.useRouteContext();
  const recent = useQuery(tasksQuery(recentParams));
  const counts = useQuery(taskCountsQuery());
  const failed = [recent, counts].find((query) => query.isError);

  function retry() {
    for (const query of [recent, counts]) {
      if (query.isError) {
        void query.refetch();
      }
    }
  }

  return (
    <Page width="content">
      <PageHeader title={`Welcome, ${session.user.name}`}>
        <Button render={<Link to="/tasks/new" search={defaultTaskListParams} />}>
          <PlusIcon data-icon="inline-start" />
          New task
        </Button>
      </PageHeader>
      <div className="flex divide-x overflow-hidden rounded-lg border">
        {taskStatusSchema.options.map((status) => (
          <Link
            key={status}
            to="/tasks"
            search={{ ...defaultTaskListParams, status }}
            className="flex flex-1 flex-col gap-1 px-3.5 py-3 transition-colors hover:bg-muted focus-visible:focus-ring-inset"
          >
            <TaskStatus status={status} />
            <span className="flex h-7 items-center text-2xl font-semibold tabular-nums">
              {counts.isPending ? <Skeleton className="h-5 w-8" /> : (counts.data?.[status] ?? "–")}
            </span>
          </Link>
        ))}
      </div>
      {failed ? (
        <div role="alert" className="flex items-center gap-3 text-sm text-error">
          <span>{failed.error?.message}</span>
          <Button variant="outline" size="sm" onClick={retry}>
            Retry
          </Button>
        </div>
      ) : (
        <section className="flex flex-col gap-2 pt-1.5" aria-labelledby="recent-tasks">
          <div className="flex items-center justify-between gap-3">
            <h2 id="recent-tasks" className="text-sm font-semibold">
              Recent tasks
            </h2>
            <Button
              variant="link"
              size="sm"
              className="-mr-2.5"
              render={<Link to="/tasks" search={defaultTaskListParams} />}
            >
              View all tasks
            </Button>
          </div>
          <TasksTable tasks={recent.data?.items} params={recentParams} />
        </section>
      )}
    </Page>
  );
}
