import { useState } from "react";
import { PlayIcon } from "@phosphor-icons/react";
import { Button } from "@monorepo/ui/components/button";

import { useMeasuredStyle } from "../hooks/use-measured-style";

const motions = [
  { use: "Menus and popovers", curve: "ease-out", className: "duration-160 ease-out" },
  { use: "Dialogs", curve: "ease-out", className: "duration-260 ease-out" },
  { use: "Sheets", curve: "ease-drawer", className: "duration-340 ease-drawer" },
  { use: "Page sections", curve: "ease-out", className: "duration-360 ease-out" },
  {
    use: "Checks",
    curve: "ease-spring",
    className: "duration-420 ease-out data-moved:ease-spring",
  },
];

export function MotionSection() {
  const [moved, setMoved] = useState(false);

  return (
    <div className="flex flex-col gap-3 border-t pt-4">
      <Button variant="outline" className="self-start" onClick={() => setMoved(!moved)}>
        <PlayIcon data-icon="inline-start" weight="fill" />
        Play all
      </Button>
      <ul className="divide-y border-t">
        {motions.map((motion) => (
          <MotionTrack key={motion.use} {...motion} moved={moved} />
        ))}
      </ul>
    </div>
  );
}

function MotionTrack({
  use,
  curve,
  className,
  moved,
}: (typeof motions)[number] & { moved: boolean }) {
  const { ref, value } = useMeasuredStyle(describeDuration);

  return (
    <li className="grid items-center gap-x-6 gap-y-2 py-3 md:grid-cols-5 lg:grid-cols-6">
      <div className="flex justify-between gap-3 md:col-span-2 lg:col-span-2">
        <span className="text-sm">{use}</span>
        <span className="text-xs leading-5 text-muted-foreground tabular-nums">
          {value} <code>{curve}</code>
        </span>
      </div>
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-md bg-muted p-1 md:col-span-3 lg:col-span-4"
      >
        <div
          ref={ref}
          data-moved={moved ? "" : undefined}
          className={`w-5/6 transition-transform data-moved:translate-x-full motion-reduce:transition-none ${className}`}
        >
          <div className="size-6 rounded-sm bg-primary" />
        </div>
      </div>
    </li>
  );
}

function describeDuration(style: CSSStyleDeclaration) {
  return `${Math.round(Number.parseFloat(style.transitionDuration) * 1000)}ms`;
}
