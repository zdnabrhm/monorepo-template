import type { ReactNode } from "react";
import { cn } from "@monorepo/ui/lib/utils";

const widths = {
  form: "max-w-2xl",
  content: "max-w-6xl",
  full: "max-w-none",
};

export function Page({ width, children }: { width: keyof typeof widths; children: ReactNode }) {
  return (
    <div className="min-w-0 flex-1 p-4 sm:p-6">
      <div className={cn("mx-auto flex w-full min-w-0 page-enter flex-col gap-4.5", widths[width])}>
        {children}
      </div>
    </div>
  );
}

export function PageHeader({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex min-h-7.5 flex-wrap items-center justify-between gap-3">
      <h1 className="min-w-0 text-2xl leading-tight font-semibold wrap-anywhere">{title}</h1>
      {children && <div className="flex shrink-0 items-center gap-2">{children}</div>}
    </div>
  );
}
