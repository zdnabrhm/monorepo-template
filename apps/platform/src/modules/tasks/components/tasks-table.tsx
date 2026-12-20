import { createColumnHelper, tableFeatures, useTable } from "@tanstack/react-table";
import { ArrowDownIcon, ArrowUpIcon } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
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
import type { Task, TaskListParams } from "../types";
import { TaskStatusBadge } from "./task-status-badge";

const features = tableFeatures({});

const helper = createColumnHelper<typeof features, Task>();

type Props = {
  tasks: Array<Task> | undefined;
  updating: boolean;
  onClearFilters: () => void;
  params: TaskListParams;
  onSort: (sort: TaskListParams["sort"]) => void;
};

export function TasksTable({ tasks, params, onSort, updating, onClearFilters }: Props) {
  const filtered = params.status !== "all" || params.search.trim() !== "";
  const columns = helper.columns([
    helper.accessor("title", {
      header: () => <SortButton name="Title" column="title" params={params} onSort={onSort} />,
      cell: ({ row }) => (
        <Link
          to="/tasks/$taskId"
          params={{ taskId: row.original.id }}
          search={params}
          className="block font-medium after:absolute after:inset-0 focus-visible:outline-2"
          title={row.original.title}
        >
          <span className="block truncate">{row.original.title}</span>
        </Link>
      ),
    }),
    helper.accessor("status", {
      header: () => <SortButton name="Status" column="status" params={params} onSort={onSort} />,
      cell: ({ row }) => <TaskStatusBadge status={row.original.status} />,
    }),
    helper.accessor("createdAt", {
      header: () => (
        <SortButton name="Created" column="createdAt" params={params} onSort={onSort} />
      ),
      cell: ({ row }) => (
        <time
          dateTime={row.original.createdAt}
          className="max-sm:text-xs max-sm:text-muted-foreground"
        >
          {new Date(row.original.createdAt).toLocaleDateString()}
        </time>
      ),
    }),
  ]);

  const table = useTable({ features, columns, data: tasks ?? [] });

  return (
    <div className="overflow-hidden rounded-md border">
      <Table className="table-fixed max-sm:block" aria-label="Tasks" aria-busy={!tasks || updating}>
        <colgroup className="max-sm:hidden">
          <col />
          <col className="w-32" />
          <col className="w-28" />
        </colgroup>
        <TableHeader className="max-sm:block">
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id} className="max-sm:flex max-sm:justify-between">
              {group.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="max-sm:flex max-sm:items-center"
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
                className="h-16 max-sm:grid max-sm:grid-cols-2 max-sm:grid-rows-2 max-sm:items-center sm:h-10"
              >
                <TableCell className="max-sm:col-span-2">
                  <Skeleton className="h-4 w-3/4" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-5 w-16" />
                </TableCell>
                <TableCell className="max-sm:justify-self-end">
                  <Skeleton className="h-4 w-20" />
                </TableCell>
              </TableRow>
            ))
          ) : table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.original.id}
                className="relative h-16 max-sm:grid max-sm:grid-cols-2 max-sm:grid-rows-2 max-sm:items-center sm:h-10"
              >
                {row.getAllCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="max-sm:first:col-span-2 max-sm:last:justify-self-end"
                  >
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="max-sm:block">
              <TableCell
                colSpan={3}
                className="h-24 text-center max-sm:grid max-sm:place-items-center"
              >
                <div className="flex flex-col items-center gap-1 whitespace-normal">
                  <span role="status" className="text-muted-foreground">
                    {filtered ? "No tasks match these filters." : "No tasks yet."}
                  </span>
                  {filtered && (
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
  const sorted = params.sort === column;
  const Icon = params.order === "asc" ? ArrowUpIcon : ArrowDownIcon;

  return (
    <Button variant="ghost" size="sm" className="-ml-3" onClick={() => onSort(column)}>
      {name}
      <span aria-hidden="true" className="size-4">
        {sorted && <Icon className="size-4" weight="bold" />}
      </span>
    </Button>
  );
}
