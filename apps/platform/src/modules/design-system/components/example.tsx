import type { ReactNode } from "react";

export function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-t py-4 md:grid-cols-5 md:gap-6 lg:grid-cols-6">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="min-w-0 md:col-span-4 lg:col-span-5">{children}</div>
    </div>
  );
}

export function ExampleRow({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>;
}
