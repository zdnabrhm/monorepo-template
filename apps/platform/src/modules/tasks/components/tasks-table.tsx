import { useState } from "react";
import { createColumnHelper, tableFeatures, useTable } from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon } from "@phosphor-icons/react";
import { Link, useLocation } from "@tanstack/react-router";
import { Checkbox } from "@monorepo/ui/components/checkbox";
import { Skeleton } from "@monorepo/ui/components/skeleton";
import { Button } from "@monorepo/ui/components/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@monorepo/ui/components/table";
import { cn } from "@monorepo/ui/lib/utils";
import { useSetTaskStatus } from "../hooks/use-set-task-status";
import type { Task, TaskListParams } from "../types";
import { TaskStatus } from "./task-status";

const features = tableFeatures({});

const helper = createColumnHelper<typeof features, Task>();

type Props = {
  tasks: Array<Task> | undefined;
  updating?: boolean;
  onClearFilters?: () => void;
  params: TaskListParams;
  onSort?: (sort: TaskListParams["sort"]) => void;
};

export function TasksTable({ tasks, params, onSort, updating = false, onClearFilters }: Props) {
  const createdTaskId = useLocation({ select: (location) => location.state.createdTaskId });
  const setStatus = useSetTaskStatus();
  const [completedIds, setCompletedIds] = useState<ReadonlySet<string>>(new Set());

  function setCompleted(taskId: string, completed: boolean) {
    setCompletedIds((previous) => {
      const next = new Set(previous);

      if (completed) {
        next.add(taskId);
      } else {
        next.delete(taskId);
      }

      return next;
    });
  }

  function toggle(task: Task, done: boolean) {
    setCompleted(task.id, done);
    setStatus.mutate({ task, status: done ? "done" : "todo" });
  }

  const preview = !onSort;
  const filtered = params.status !== "all" || params.search.trim() !== "";
  const columns = helper.columns([
    helper.display({
      id: "complete",
      header: () => <span className="sr-only">Complete</span>,
      cell: ({ row }) => (
        <div className={cn("relative z-10 flex", preview && "ml-1.5")}>
          <Checkbox
            variant="round"
            aria-label={`Complete ${row.original.title}`}
            checked={row.original.status === "done"}
            onCheckedChange={(checked) => toggle(row.original, checked === true)}
          />
        </div>
      ),
    }),
    helper.accessor("title", {
      header: () => <SortButton name="Title" column="title" params={params} onSort={onSort} />,
      cell: ({ row }) => (
        <Link
          to="/tasks/$taskId"
          params={{ taskId: row.original.id }}
          search={params}
          className="block after:absolute after:inset-0 after:-outline-offset-2 focus-visible:outline-none focus-visible:after:outline-2"
          title={row.original.title}
        >
          <span
            className={cn(
              "block truncate data-done:text-muted-foreground",
              preview && "max-sm:mr-1.5",
            )}
            data-done={row.original.status === "done" ? "" : undefined}
          >
            {row.original.status === "done" ? (
              <span className="strike-line group-data-completed/row:motion-safe:animate-strike">
                {row.original.title}
              </span>
            ) : (
              row.original.title
            )}
          </span>
        </Link>
      ),
    }),
    helper.accessor("status", {
      header: () => <SortButton name="Status" column="status" params={params} onSort={onSort} />,
      cell: ({ row }) => <TaskStatus status={row.original.status} />,
    }),
    helper.accessor("createdAt", {
      header: () => (
        <span className={cn(preview && "mr-1.5")}>
          <SortButton name="Created" column="createdAt" params={params} onSort={onSort} />
        </span>
      ),
      cell: ({ row }) => (
        <time
          dateTime={row.original.createdAt}
          className={cn("block text-xs text-muted-foreground tabular-nums", preview && "mr-1.5")}
        >
          {new Date(row.original.createdAt).toLocaleDateString()}
        </time>
      ),
    }),
  ]);

  const table = useTable({ features, columns, data: tasks ?? [] });

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table className="table-fixed max-sm:block" aria-label="Tasks" aria-busy={!tasks || updating}>
        <colgroup className="max-sm:hidden">
          <col className={preview ? "w-12" : "w-10"} />
          <col />
          <col className="w-32" />
          <col className="w-28" />
        </colgroup>
        <TableHeader className={preview ? "max-sm:sr-only" : "max-sm:block"}>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id} className="max-sm:flex max-sm:justify-between">
              {group.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={cn(
                    "max-sm:flex max-sm:items-center max-sm:first:hidden",
                    preview && "last:text-right",
                  )}
                  aria-sort={
                    header.column.id === params.sort
                      ? params.order === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                >
                  {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody inert={updating} className="max-sm:block">
          {!tasks ? (
            Array.from({ length: params.pageSize }, (_, index) => (
              <TableRow
                key={index}
                aria-hidden="true"
                className="h-16 max-sm:grid max-sm:grid-cols-8 max-sm:content-center max-sm:items-center sm:h-10 sm:pointer-coarse:h-11"
              >
                <TableCell className="max-sm:row-span-2">
                  <Skeleton className={cn("size-4", preview && "ml-1.5")} />
                </TableCell>
                <TableCell className="max-sm:col-span-7">
                  <Skeleton className="h-4 w-3/4" />
                </TableCell>
                <TableCell className="max-sm:col-span-4 max-sm:-mt-2">
                  <Skeleton className="h-4 w-20" />
                </TableCell>
                <TableCell className="max-sm:col-span-3 max-sm:-mt-2 max-sm:justify-self-end">
                  <Skeleton className={cn("h-4 w-16", preview && "mr-1.5 ml-auto")} />
                </TableCell>
              </TableRow>
            ))
          ) : table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.original.id}
                data-added={row.original.id === createdTaskId ? "" : undefined}
                data-completed={completedIds.has(row.original.id) ? "" : undefined}
                onAnimationEnd={(event) => {
                  if (event.animationName === "wash-completed") {
                    setCompleted(row.original.id, false);
                  }
                }}
                className="relative h-16 max-sm:grid max-sm:grid-cols-8 max-sm:content-center max-sm:items-center sm:h-10 sm:pointer-coarse:h-11"
              >
                {row.getAllCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={cn(
                      "max-sm:first:row-span-2 max-sm:last:justify-self-end max-sm:nth-2:col-span-7 max-sm:nth-3:col-span-4 max-sm:nth-3:-mt-2 max-sm:nth-4:col-span-3 max-sm:nth-4:-mt-2",
                      preview && "last:text-right",
                    )}
                  >
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="max-sm:block">
              <TableCell
                colSpan={4}
                className="h-24 text-center max-sm:grid max-sm:place-items-center"
              >
                <div className="flex flex-col items-center gap-1 whitespace-normal">
                  <span role="status" className="text-muted-foreground">
                    {filtered ? "No tasks match these filters." : "No tasks yet."}
                  </span>
                  {filtered && onClearFilters && (
                    <Button variant="link" size="sm" onClick={onClearFilters}>
                      Clear filters
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

function SortButton({
  name,
  column,
  params,
  onSort,
}: {
  name: string;
  column: TaskListParams["sort"];
  params: TaskListParams;
  onSort: Props["onSort"];
}) {
  if (!onSort) {
    return name;
  }

  const sorted = params.sort === column;
  const Icon = params.order === "asc" ? ArrowUpIcon : ArrowDownIcon;

  return (
    <Button variant="ghost" size="sm" className="-ml-2.5" onClick={() => onSort(column)}>
      {name}
      <span aria-hidden="true" className="size-4">
        {sorted && <Icon className="size-4" weight="bold" />}
      </span>
    </Button>
  );
}
