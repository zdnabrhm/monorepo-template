import { useForm } from "@tanstack/react-form";
import { useDebouncer } from "@tanstack/react-pacer";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Link, Navigate, createFileRoute } from "@tanstack/react-router";
import { Button } from "@monorepo/ui/components/button";
import { CaretLeftIcon, CaretRightIcon, PlusIcon } from "@phosphor-icons/react";
import { Spinner } from "@monorepo/ui/components/spinner";
import { Input } from "@monorepo/ui/components/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@monorepo/ui/components/select";
import { TasksTable } from "@/modules/tasks/components/tasks-table";
import { tasksQuery } from "@/modules/tasks/queries";
import { taskFilterSchema } from "@/modules/tasks/schema";
import type { TaskListParams } from "@/modules/tasks/types";

const statusFilters = [
  { label: "All statuses", value: "all" },
  { label: "To do", value: "todo" },
  { label: "In progress", value: "in_progress" },
  { label: "Done", value: "done" },
];

export const Route = createFileRoute("/_authenticated/tasks/")({
  component: TasksPage,
});

function TasksPage() {
  const params = Route.useSearch();
  const navigate = Route.useNavigate();
  const form = useForm({ defaultValues: { search: params.search } });
  const tasks = useQuery({ ...tasksQuery(params), placeholderData: keepPreviousData });

  const changeSearch = useDebouncer(
    (search: string) => {
      void navigate({
        replace: true,
        search: (previous) => ({ ...previous, search, page: 1 }),
      });
    },
    { wait: 300 },
  );

  function change(changes: Partial<TaskListParams>) {
    void navigate({ search: (previous) => ({ ...previous, ...changes }) });
  }

  function sort(column: TaskListParams["sort"]) {
    change({
      sort: column,
      order: params.sort === column && params.order === "asc" ? "desc" : "asc",
      page: 1,
    });
  }

  const total = tasks.data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / params.pageSize));

  if (tasks.isSuccess && !tasks.isFetching && !tasks.isPlaceholderData && params.page > pageCount) {
    return <Navigate to="/tasks" search={{ ...params, page: pageCount }} replace />;
  }

  function clearFilters() {
    changeSearch.cancel();
    form.reset({ search: "" });
    change({ search: "", status: "all", page: 1 });
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold">Tasks</h1>
          {tasks.isFetching && <Spinner aria-label="Loading tasks" />}
        </div>
        <Button render={<Link to="/tasks/new" search={params} />}>
          <PlusIcon data-icon="inline-start" />
          New task
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <form.Field name="search">
          {(field) => (
            <Input
              className="min-w-0 flex-1 sm:max-w-xs"
              maxLength={200}
              type="search"
              placeholder="Search tasks"
              aria-label="Search tasks"
              value={field.state.value}
              onChange={(event) => {
                const search = event.target.value;
                field.setValue(search, { dontUpdateMeta: true });
                changeSearch.maybeExecute(search);
              }}
            />
          )}
        </form.Field>
        <Select
          items={statusFilters}
          value={params.status}
          onValueChange={(value) => change({ status: taskFilterSchema.parse(value), page: 1 })}
        >
          <SelectTrigger aria-label="Filter by status" className="w-34 shrink-0 sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {statusFilters.map((filter) => (
                <SelectItem key={filter.value} value={filter.value}>
                  {filter.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      {tasks.isError ? (
        <div role="alert" className="flex items-center gap-3 text-sm text-destructive">
          <span>{tasks.error.message}</span>
          <Button variant="outline" size="sm" onClick={() => void tasks.refetch()}>
            Retry
          </Button>
        </div>
      ) : (
        <>
          <TasksTable
            tasks={tasks.data?.items}
            params={params}
            onSort={sort}
            onClearFilters={clearFilters}
            updating={tasks.isPlaceholderData}
          />
          {total > 0 && (
            <nav
              aria-label="Task pagination"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm tabular-nums sm:justify-between"
            >
              <span role="status" className="text-muted-foreground">
                {total} {total === 1 ? "task" : "tasks"}
              </span>
              {pageCount > 1 && (
                <div className="flex items-center gap-2">
                  <span className="max-sm:order-last">
                    Page {params.page} of {pageCount}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Previous"
                    disabled={params.page <= 1 || tasks.isPlaceholderData}
                    onClick={() => change({ page: params.page - 1 })}
                  >
                    <CaretLeftIcon />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Next"
                    disabled={params.page >= pageCount || tasks.isPlaceholderData}
                    onClick={() => change({ page: params.page + 1 })}
                  >
                    <CaretRightIcon />
                  </Button>
                </div>
              )}
            </nav>
          )}
        </>
      )}
    </div>
  );
}
