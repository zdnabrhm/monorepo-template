import { FolderIcon } from "@phosphor-icons/react";
import { Alert, AlertDescription, AlertTitle } from "@monorepo/ui/components/alert";
import { Badge } from "@monorepo/ui/components/badge";
import { Button } from "@monorepo/ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@monorepo/ui/components/empty";
import { Progress, ProgressLabel, ProgressValue } from "@monorepo/ui/components/progress";
import { Skeleton } from "@monorepo/ui/components/skeleton";
import { Spinner } from "@monorepo/ui/components/spinner";
import { toast } from "@monorepo/ui/components/toast";

import { TaskStatus } from "@/modules/tasks/components/task-status";
import { taskStatusSchema } from "@/modules/tasks/schema";
import { Example, ExampleRow } from "./example";

export function FeedbackSection() {
  return (
    <>
      <Example title="Status">
        <ExampleRow>
          {taskStatusSchema.options.map((status) => (
            <TaskStatus key={status} status={status} />
          ))}
        </ExampleRow>
      </Example>
      <Example title="Badge">
        <ExampleRow>
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <div className="flex w-32">
            <Badge variant="secondary" className="max-w-full">
              <span className="truncate">Waiting for customer reply</span>
            </Badge>
          </div>
        </ExampleRow>
      </Example>
      <Example title="Alert">
        <div className="flex flex-col gap-3">
          <Alert>
            <AlertTitle>Your trial ends on Friday</AlertTitle>
            <AlertDescription>Choose a plan to keep your projects.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>Could not load tasks</AlertTitle>
            <AlertDescription>Check your connection and try again.</AlertDescription>
          </Alert>
        </div>
      </Example>
      <Example title="Toast">
        <ExampleRow>
          <Button variant="outline" onClick={() => toast.success("Changes saved")}>
            Show success
          </Button>
          <Button variant="outline" onClick={() => toast.error("Could not save changes")}>
            Show error
          </Button>
        </ExampleRow>
      </Example>
      <Example title="Loading">
        <div className="flex items-center gap-6">
          <Spinner aria-label="Loading sample" />
          <div aria-hidden="true" className="flex w-full max-w-xs flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </Example>
      <Example title="Progress">
        <Progress value={64} className="max-w-xs">
          <ProgressLabel>Uploading files</ProgressLabel>
          <ProgressValue />
        </Progress>
      </Example>
      <Example title="Empty">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderIcon />
            </EmptyMedia>
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>Projects keep related tasks together.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Create project</Button>
          </EmptyContent>
        </Empty>
      </Example>
    </>
  );
}
