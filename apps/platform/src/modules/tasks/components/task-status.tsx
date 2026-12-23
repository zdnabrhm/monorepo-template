import { CheckCircleIcon, CircleHalfIcon, CircleIcon } from "@phosphor-icons/react";
import { statusLabels } from "../schema";
import type { TaskStatus as Status } from "../types";

const statusIcons = {
  todo: <CircleIcon aria-hidden="true" weight="bold" className="size-3.5 text-muted-foreground" />,
  in_progress: (
    <CircleHalfIcon aria-hidden="true" weight="fill" className="size-3.5 text-warning" />
  ),
  done: <CheckCircleIcon aria-hidden="true" weight="fill" className="size-3.5 text-success" />,
} satisfies Record<Status, React.ReactNode>;

export function TaskStatus({ status }: { status: Status }) {
  return (
    <span className="flex items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground">
      {statusIcons[status]}
      {statusLabels[status]}
    </span>
  );
}
