import * as React from "react";
import { Toggle as TogglePrimitive } from "@ui-sdk/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const toggleVariants = cva(
  "group/toggle relative inline-flex touch-target items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap transition-[color,background-color,box-shadow] outline-none hover:bg-muted hover:text-foreground focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-error aria-invalid:ring-error/20 aria-pressed:bg-muted dark:aria-invalid:ring-error/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent shadow-xs hover:bg-muted",
        segmented:
          "rounded-sm text-muted-foreground hover:bg-transparent aria-checked:bg-background aria-checked:bg-linear-to-b aria-checked:from-transparent aria-checked:to-(--raised-shade) aria-checked:text-foreground aria-checked:shadow-(--raised-shadow) aria-checked:ring-1 aria-checked:ring-input dark:aria-checked:bg-accent aria-pressed:bg-background aria-pressed:bg-linear-to-b aria-pressed:from-transparent aria-pressed:to-(--raised-shade) aria-pressed:text-foreground aria-pressed:shadow-(--raised-shadow) aria-pressed:ring-1 aria-pressed:ring-input dark:aria-pressed:bg-accent",
      },
      size: {
        default:
          "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        sm: "h-7 min-w-7 px-2.5 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 rounded-[min(var(--radius-md),12px)] text-[0.8rem] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
    },
    compoundVariants: [
      { variant: "segmented", size: "default", className: "h-7" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive> & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive className={cn(toggleVariants({ variant, size, className }))} {...props} />
  );
}

export { Toggle, toggleVariants };
