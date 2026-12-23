import { useQueries, useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { PlusIcon } from "@phosphor-icons/react";
import { Button } from "@monorepo/ui/components/button";
import { Skeleton } from "@monorepo/ui/components/skeleton";

import { Page, PageHeader } from "@/components/page";
import { TasksTable } from "@/modules/tasks/components/tasks-table";
import { taskCountQuery, tasksQuery } from "@/modules/tasks/queries";
import { defaultTaskListParams, statusLabels, taskStatusSchema } from "@/modules/tasks/schema";

const recentParams = { ...defaultTaskListParams, pageSize: 5 };

export const Route = createFileRoute("/_authenticated/")({
  beforeLoad: () => ({ breadcrumb: "Dashboard" }),
  component: Dashboard,
});

function Dashboard() {
  const { session } = Route.useRouteContext();
  const recent = useQuery(tasksQuery(recentParams));
  const counts = useQueries({ queries: taskStatusSchema.options.map(taskCountQuery) });
  const failed = [recent, ...counts].find((query) => query.isError);

  function retry() {
    for (const query of [recent, ...counts]) {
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
      <div className="grid grid-cols-3 divide-x overflow-hidden rounded-lg border">
        {taskStatusSchema.options.map((status, index) => (
          <Link
            key={status}
            to="/tasks"
            search={{ ...defaultTaskListParams, status }}
            className="flex flex-col gap-1 px-3.5 py-3 text-xs text-muted-foreground -outline-offset-2 transition-colors hover:bg-muted focus-visible:outline-2"
          >
            {statusLabels[status]}
            <span className="flex h-7 items-center text-2xl font-semibold text-foreground tabular-nums">
              {counts[index]?.isPending ? (
                <Skeleton className="h-5 w-8" />
              ) : (
                (counts[index]?.data ?? "–")
              )}
            </span>
          </Link>
        ))}
      </div>
      {failed ? (
        <div role="alert" className="flex items-center gap-3 text-sm text-destructive">
          <span>{failed.error?.message}</span>
          <Button variant="outline" size="sm" onClick={retry}>
            Retry
          </Button>
        </div>
      ) : (
        <section className="flex flex-col gap-2.5" aria-labelledby="recent-tasks">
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
