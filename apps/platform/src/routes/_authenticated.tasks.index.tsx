import { useForm } from "@tanstack/react-form";
import { useDebouncedCallback } from "@tanstack/react-pacer";
import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Button } from "@monorepo/ui/components/button";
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
  const tasks = useQuery(tasksQuery(params));

  const changeSearch = useDebouncedCallback(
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

  const pageCount = Math.max(1, Math.ceil((tasks.data?.total ?? 0) / params.pageSize));

  return (
    <main className="flex flex-1 flex-col gap-4 p-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Tasks</h1>
        <Button render={<Link to="/tasks/new" search={params} />}>New task</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <form.Field name="search">
          {(field) => (
            <Input
              className="max-w-xs"
              type="search"
              placeholder="Search tasks"
              aria-label="Search tasks"
              value={field.state.value}
              onChange={(event) => {
                const search = event.target.value;
                field.setValue(search, { dontUpdateMeta: true });
                changeSearch(search);
              }}
            />
          )}
        </form.Field>
        <Select
          items={statusFilters}
          value={params.status}
          onValueChange={(value) => change({ status: taskFilterSchema.parse(value), page: 1 })}
        >
          <SelectTrigger aria-label="Filter by status" className="w-40">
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
      {tasks.isPending ? (
        <p className="text-sm text-muted-foreground">Loading tasks...</p>
      ) : tasks.isError ? (
        <div role="alert" className="flex items-center gap-3 text-sm text-destructive">
          <span>{tasks.error.message}</span>
          <Button variant="outline" size="sm" onClick={() => void tasks.refetch()}>
            Retry
          </Button>
        </div>
      ) : (
        <>
          <TasksTable tasks={tasks.data.items} params={params} onSort={sort} />
          <div className="flex items-center justify-between text-sm">
            <span>{tasks.data.total} tasks</span>
            <div className="flex items-center gap-2">
              <span>
                Page {params.page} of {pageCount}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={params.page <= 1}
                onClick={() => change({ page: params.page - 1 })}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={params.page >= pageCount}
                onClick={() => change({ page: params.page + 1 })}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
