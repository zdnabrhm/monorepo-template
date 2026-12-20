import { Badge } from "@monorepo/ui/components/badge";
import { statusLabels } from "../schema";
import type { TaskStatus } from "../types";

type BadgeVariant = NonNullable<React.ComponentProps<typeof Badge>["variant"]>;

const statusVariants: Record<TaskStatus, BadgeVariant> = {
  todo: "outline",
  in_progress: "secondary",
  done: "default",
};

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  return <Badge variant={statusVariants[status]}>{statusLabels[status]}</Badge>;
}
