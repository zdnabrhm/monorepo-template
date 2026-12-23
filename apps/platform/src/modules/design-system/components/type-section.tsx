import { CodeBlockCopyButton } from "@monorepo/ui/components/code-block";

import { useMeasuredStyle } from "../hooks/use-measured-style";

const steps = [
  { utility: "text-2xl", use: "Page title", className: "text-2xl font-semibold" },
  { utility: "text-xl", use: "Panel title", className: "text-xl font-semibold" },
  { utility: "text-base", use: "Dialog title", className: "text-base leading-snug font-semibold" },
  { utility: "text-sm", use: "Section title", className: "text-sm font-semibold" },
  { utility: "text-sm", use: "Body text and table rows", className: "text-sm" },
  {
    utility: "text-2sm",
    use: "Buttons, tabs, and navigation",
    className: "text-2sm font-medium",
  },
  { utility: "text-xs", use: "Statuses, dates, and counts", className: "text-xs" },
];

export function TypeSection() {
  return (
    <ul className="divide-y border-t">
      {steps.map((step) => (
        <TypeStep key={step.use} {...step} />
      ))}
    </ul>
  );
}

function TypeStep({ utility, use, className }: (typeof steps)[number]) {
  const { ref, value } = useMeasuredStyle(describeType);

  return (
    <li className="flex min-h-12 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5">
      <span ref={ref} className={className}>
        {use}
      </span>
      <span className="flex items-center gap-3 text-xs text-muted-foreground tabular-nums">
        {value}
        <span className="flex w-24 items-center justify-between">
          <code>{utility}</code>
          <CodeBlockCopyButton
            className="-mr-1.25 pointer-coarse:-mr-2"
            value={utility}
            aria-label={`Copy ${utility}`}
            title={`Copy ${utility}`}
          />
        </span>
      </span>
    </li>
  );
}

function describeType(style: CSSStyleDeclaration) {
  const size = Number.parseFloat(style.fontSize);
  const lineHeight = Math.round(Number.parseFloat(style.lineHeight));

  return `${size}/${lineHeight}, weight ${style.fontWeight}`;
}
