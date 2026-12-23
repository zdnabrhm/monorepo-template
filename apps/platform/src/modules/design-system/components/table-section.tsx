import { useState } from "react";
import { PlusIcon } from "@phosphor-icons/react";
import { Button } from "@monorepo/ui/components/button";
import { Checkbox } from "@monorepo/ui/components/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@monorepo/ui/components/table";

import { TaskStatus } from "@/modules/tasks/components/task-status";
import type { Task } from "@/modules/tasks/types";
import { ExampleRow } from "./example";

type SampleTask = Pick<Task, "title" | "status"> & {
  id: number;
  change?: "added" | "completed";
};

const initialTasks: Array<SampleTask> = [
  {
    id: 3,
    title:
      "Review the onboarding copy for the workspace settings page, then share the open questions with legal, support, and the design team before Friday",
    status: "todo",
  },
  { id: 2, title: "Fix the login redirect", status: "in_progress" },
  { id: 1, title: "Write the API docs", status: "done" },
];

export function TableSection() {
  const [tasks, setTasks] = useState(initialTasks);

  function add() {
    setTasks((previous) => {
      const id = previous.length + 1;

      return [{ id, title: `New task ${id}`, status: "todo", change: "added" }, ...previous];
    });
  }

  function update(id: number, changes: Partial<SampleTask>) {
    setTasks((previous) =>
      previous.map((task) => (task.id === id ? { ...task, ...changes } : task)),
    );
  }

  return (
    <div className="flex flex-col gap-3 border-t pt-4">
      <ExampleRow>
        <Button variant="outline" onClick={add}>
          <PlusIcon data-icon="inline-start" />
          Add task
        </Button>
        {tasks.length > 0 ? (
          <Button variant="outline" onClick={() => setTasks([])}>
            Remove all
          </Button>
        ) : (
          <Button variant="outline" onClick={() => setTasks(initialTasks)}>
            Restore samples
          </Button>
        )}
      </ExampleRow>
      <div className="overflow-hidden rounded-lg border">
        <Table className="table-fixed" aria-label="Sample tasks">
          <colgroup>
            <col className="w-10" />
            <col />
            <col className="w-32" />
          </colgroup>
          <TableHeader>
            <TableRow>
              <TableHead>
                <span className="sr-only">Complete</span>
              </TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => {
              const done = task.status === "done";

              return (
                <TableRow
                  key={task.id}
                  className="h-10 pointer-coarse:h-11"
                  data-added={task.change === "added" ? "" : undefined}
                  data-completed={task.change === "completed" ? "" : undefined}
                  onAnimationEnd={(event) => {
                    if (event.animationName.startsWith("wash-")) {
                      update(task.id, { change: undefined });
                    }
                  }}
                >
                  <TableCell>
                    <div className="flex">
                      <Checkbox
                        variant="round"
                        aria-label={`Complete ${task.title}`}
                        checked={done}
                        onCheckedChange={(checked) =>
                          update(
                            task.id,
                            checked === true
                              ? { status: "done", change: "completed" }
                              : { status: "todo", change: undefined },
                          )
                        }
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <span
                      className="block truncate data-done:text-muted-foreground"
                      data-done={done ? "" : undefined}
                      title={task.title}
                    >
                      <span
                        className={
                          done
                            ? "strike-line group-data-completed/row:motion-safe:animate-strike"
                            : undefined
                        }
                      >
                        {task.title}
                      </span>
                    </span>
                  </TableCell>
                  <TableCell>
                    <TaskStatus status={task.status} />
                  </TableCell>
                </TableRow>
              );
            })}
            {tasks.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  <span role="status" className="text-muted-foreground">
                    No tasks yet.
                  </span>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
