import type { ReactNode } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@monorepo/ui/components/table";

type StateProps = {
  "data-pinned"?: string;
  "aria-invalid"?: boolean;
  disabled?: boolean;
};

const stateProps = {
  default: {},
  hover: { "data-pinned": "hover" },
  focus: { "data-pinned": "focus-visible" },
  pressed: { "data-pinned": "hover active" },
  disabled: { disabled: true },
  invalid: { "aria-invalid": true },
} satisfies Record<string, StateProps>;

const stateLabels = {
  default: "Default",
  hover: "Hover",
  focus: "Focus",
  pressed: "Pressed",
  disabled: "Disabled",
  invalid: "Invalid",
} satisfies Record<keyof typeof stateProps, string>;

type Props = {
  label: string;
  states: ReadonlyArray<keyof typeof stateProps>;
  rows: ReadonlyArray<{ name: string; render: (props: StateProps) => ReactNode }>;
};

export function StateGrid({ label, states, rows }: Props) {
  return (
    <Table aria-label={label}>
      <TableHeader>
        <TableRow>
          <TableHead>
            <span className="sr-only">Name</span>
          </TableHead>
          {states.map((state) => (
            <TableHead key={state}>{stateLabels[state]}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.name}>
            <TableCell>
              <span className="-ml-2 text-xs text-muted-foreground">{row.name}</span>
            </TableCell>
            {states.map((state) => (
              <TableCell key={state}>
                <div className="flex" inert={state !== "default"}>
                  {row.render(stateProps[state])}
                </div>
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
