import type { ReactNode } from "react";
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { Badge } from "@monorepo/ui/components/badge";
import { Button } from "@monorepo/ui/components/button";

import { TaskStatus } from "@/modules/tasks/components/task-status";
import { statusLabels, taskStatusSchema } from "@/modules/tasks/schema";
import { Example, ExampleRow } from "./example";

export function RuleSection() {
  return (
    <>
      <Example title="One main action">
        <Pair
          good={
            <>
              <Button>Save changes</Button>
              <Button variant="outline">Cancel</Button>
            </>
          }
          bad={
            <>
              <Button>Save changes</Button>
              <Button>Cancel</Button>
            </>
          }
        />
      </Example>
      <Example title="Name the action">
        <Pair
          good={
            <>
              <Button variant="destructive">Delete project</Button>
              <Button variant="outline">Keep project</Button>
            </>
          }
          bad={
            <>
              <Button variant="destructive">Yes</Button>
              <Button variant="outline">No</Button>
            </>
          }
        />
      </Example>
      <Example title="Quiet status">
        <Pair
          good={taskStatusSchema.options.map((status) => (
            <TaskStatus key={status} status={status} />
          ))}
          bad={taskStatusSchema.options.map((status) => (
            <Badge key={status}>{statusLabels[status]}</Badge>
          ))}
        />
      </Example>
    </>
  );
}

function Pair({ good, bad }: { good: ReactNode; bad: ReactNode }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-1.5 text-xs font-medium text-success">
          <CheckIcon aria-hidden="true" weight="bold" />
          Do
        </span>
        <ExampleRow>{good}</ExampleRow>
      </div>
      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-1.5 text-xs font-medium text-destructive">
          <XIcon aria-hidden="true" weight="bold" />
          Don&apos;t
        </span>
        <ExampleRow>{bad}</ExampleRow>
      </div>
    </div>
  );
}
