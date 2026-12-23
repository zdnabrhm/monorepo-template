"use client";

import * as React from "react";
import { CheckboxIndicator, Checkbox as CheckboxPrimitive } from "@ui-sdk/react/checkbox";
import { cn } from "cn";
import { CheckIcon } from "@phosphor-icons/react";

function Checkbox({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive> & { variant?: "default" | "round" }) {
  return (
    <CheckboxPrimitive
      data-variant={variant}
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-control shadow-xs transition-shadow outline-none group-has-disabled/field:opacity-50 in-[[data-slot=field-label]:has(>[data-slot=field])]:outline-none! touch-target after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:focus-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary",
        variant === "round" &&
          "rounded-full shadow-none transition-[background-color,border-color,scale] group-data-completed/row:motion-safe:animate-check motion-safe:active:scale-88 dark:bg-transparent data-checked:border-success data-checked:bg-success data-checked:text-background dark:data-checked:bg-success",
        className,
      )}
      {...props}
    >
      <CheckboxIndicator className="grid place-content-center text-current transition-none [&>svg]:size-3">
        <CheckIcon />
      </CheckboxIndicator>
    </CheckboxPrimitive>
  );
}

export { Checkbox };
