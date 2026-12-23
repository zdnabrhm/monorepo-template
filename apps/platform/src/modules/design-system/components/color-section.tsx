import { WarningIcon } from "@phosphor-icons/react";
import { CodeBlockCopyButton } from "@monorepo/ui/components/code-block";

import { useContrast } from "../hooks/use-contrast";
import { Example } from "./example";

type Color = {
  name: string;
  use: string;
  utility: string;
  swatch: string;
  text: string;
  surface: string;
  minimum?: number;
};

const surfaces: Array<Color> = [
  {
    name: "background",
    use: "Page",
    utility: "bg-background",
    swatch: "bg-background text-foreground",
    text: "foreground",
    surface: "background",
    minimum: 4.5,
  },
  {
    name: "sidebar",
    use: "Navigation",
    utility: "bg-sidebar",
    swatch: "bg-sidebar text-sidebar-foreground",
    text: "sidebar-foreground",
    surface: "sidebar",
    minimum: 4.5,
  },
  {
    name: "popover",
    use: "Menus, dialogs",
    utility: "bg-popover",
    swatch: "bg-popover text-popover-foreground",
    text: "popover-foreground",
    surface: "popover",
    minimum: 4.5,
  },
  {
    name: "card",
    use: "Cards, alerts",
    utility: "bg-card",
    swatch: "bg-card text-card-foreground",
    text: "card-foreground",
    surface: "card",
    minimum: 4.5,
  },
  {
    name: "muted",
    use: "Hover, tracks",
    utility: "bg-muted",
    swatch: "bg-muted text-muted-foreground",
    text: "muted-foreground",
    surface: "muted",
    minimum: 4.5,
  },
  {
    name: "accent",
    use: "Menu highlight",
    utility: "bg-accent",
    swatch: "bg-accent text-accent-foreground",
    text: "accent-foreground",
    surface: "accent",
    minimum: 4.5,
  },
];

const texts: Array<Color> = [
  {
    name: "foreground",
    use: "Main text",
    utility: "text-foreground",
    swatch: "bg-background text-foreground",
    text: "foreground",
    surface: "background",
    minimum: 4.5,
  },
  {
    name: "muted-foreground",
    use: "Secondary text",
    utility: "text-muted-foreground",
    swatch: "bg-background text-muted-foreground",
    text: "muted-foreground",
    surface: "background",
    minimum: 4.5,
  },
  {
    name: "link",
    use: "Links",
    utility: "text-link",
    swatch: "bg-background text-link",
    text: "link",
    surface: "background",
    minimum: 4.5,
  },
  {
    name: "error",
    use: "Errors, field outlines",
    utility: "text-error",
    swatch: "bg-background text-error",
    text: "error",
    surface: "background",
    minimum: 4.5,
  },
];

const actions: Array<Color> = [
  {
    name: "primary",
    use: "Main button",
    utility: "bg-primary",
    swatch: "bg-primary text-primary-foreground",
    text: "primary-foreground",
    surface: "primary",
    minimum: 4.5,
  },
  {
    name: "primary-hover",
    use: "Main button hover",
    utility: "bg-primary-hover",
    swatch: "bg-primary-hover text-primary-foreground",
    text: "primary-foreground",
    surface: "primary-hover",
    minimum: 4.5,
  },
  {
    name: "secondary",
    use: "Quiet button",
    utility: "bg-secondary",
    swatch: "bg-secondary text-secondary-foreground",
    text: "secondary-foreground",
    surface: "secondary",
    minimum: 4.5,
  },
  {
    name: "destructive",
    use: "Delete button",
    utility: "bg-destructive",
    swatch: "bg-destructive text-destructive-foreground",
    text: "destructive-foreground",
    surface: "destructive",
    minimum: 4.5,
  },
];

const statuses: Array<Color> = [
  {
    name: "success",
    use: "Done",
    utility: "text-success",
    swatch: "bg-background text-success",
    text: "success",
    surface: "background",
    minimum: 4.5,
  },
  {
    name: "warning",
    use: "In progress",
    utility: "text-warning",
    swatch: "bg-background text-warning",
    text: "warning",
    surface: "background",
    minimum: 4.5,
  },
  {
    name: "info",
    use: "Information",
    utility: "text-info",
    swatch: "bg-background text-info",
    text: "info",
    surface: "background",
    minimum: 4.5,
  },
];

const lines: Array<Color> = [
  {
    name: "border",
    use: "Dividers",
    utility: "border-border",
    swatch: "bg-border",
    text: "border",
    surface: "background",
  },
  {
    name: "input",
    use: "Outline buttons",
    utility: "border-input",
    swatch: "bg-input",
    text: "input",
    surface: "background",
  },
  {
    name: "control",
    use: "Fields, checkboxes",
    utility: "border-control",
    swatch: "bg-control",
    text: "control",
    surface: "background",
    minimum: 3,
  },
  {
    name: "ring",
    use: "Keyboard focus",
    utility: "focus-ring",
    swatch: "bg-ring",
    text: "ring",
    surface: "background",
    minimum: 3,
  },
];

const charts: Array<Color> = [
  {
    name: "chart-1",
    use: "First series",
    utility: "bg-chart-1",
    swatch: "bg-chart-1",
    text: "chart-1",
    surface: "background",
    minimum: 3,
  },
  {
    name: "chart-2",
    use: "Second series",
    utility: "bg-chart-2",
    swatch: "bg-chart-2",
    text: "chart-2",
    surface: "background",
    minimum: 3,
  },
  {
    name: "chart-3",
    use: "Third series",
    utility: "bg-chart-3",
    swatch: "bg-chart-3",
    text: "chart-3",
    surface: "background",
    minimum: 3,
  },
  {
    name: "chart-4",
    use: "Fourth series",
    utility: "bg-chart-4",
    swatch: "bg-chart-4",
    text: "chart-4",
    surface: "background",
    minimum: 3,
  },
  {
    name: "chart-5",
    use: "Fifth series",
    utility: "bg-chart-5",
    swatch: "bg-chart-5",
    text: "chart-5",
    surface: "background",
    minimum: 3,
  },
];

const groups = [
  { title: "Surfaces", colors: surfaces, sample: true },
  { title: "Text", colors: texts, sample: true },
  { title: "Actions", colors: actions, sample: true },
  { title: "Status", colors: statuses, sample: true },
  { title: "Lines", colors: lines, sample: false },
  { title: "Charts", colors: charts, sample: false },
];

export function ColorSection() {
  return groups.map((group) => (
    <Example key={group.title} title={group.title}>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
        {group.colors.map((color) => (
          <Swatch key={color.name} color={color} sample={group.sample} />
        ))}
      </ul>
    </Example>
  ));
}

function Swatch({ color, sample }: { color: Color; sample: boolean }) {
  const ratio = useContrast(color.text, color.surface);
  const failing = color.minimum !== undefined && ratio < color.minimum;

  return (
    <li className="flex min-w-0 flex-col">
      <div
        className={`flex h-14 items-end rounded-md border px-2.5 py-2 text-sm font-medium ${color.swatch}`}
      >
        {sample && <span aria-hidden="true">Aa</span>}
      </div>
      <div className="mt-1.5 flex h-6 items-center justify-between gap-2">
        <span className="truncate text-2sm font-medium">{color.name}</span>
        <CodeBlockCopyButton
          className="-mr-1.25 pointer-coarse:-mr-2"
          value={color.utility}
          aria-label={`Copy ${color.utility}`}
          title={`Copy ${color.utility}`}
        />
      </div>
      <div className="flex flex-wrap justify-between gap-x-2 text-xs text-muted-foreground">
        <span>{color.use}</span>
        {failing ? (
          <span className="flex items-center gap-1 text-error tabular-nums">
            <WarningIcon aria-hidden="true" weight="bold" />
            {formatRatio(ratio)}, needs {color.minimum}
          </span>
        ) : (
          <span className="tabular-nums">{formatRatio(ratio)}</span>
        )}
      </div>
    </li>
  );
}

function formatRatio(ratio: number) {
  return `${(Math.floor(ratio * 10) / 10).toFixed(1)}:1`;
}
