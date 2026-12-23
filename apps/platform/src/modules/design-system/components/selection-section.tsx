import type { ComponentProps } from "react";
import { useState } from "react";
import { Checkbox } from "@monorepo/ui/components/checkbox";
import { Label } from "@monorepo/ui/components/label";
import { RadioGroup, RadioGroupItem } from "@monorepo/ui/components/radio-group";
import { Switch } from "@monorepo/ui/components/switch";
import { ToggleGroup, ToggleGroupItem } from "@monorepo/ui/components/toggle-group";

import { Example } from "./example";
import { StateGrid } from "./state-grid";

const optionsClassName = "flex flex-wrap items-center gap-x-6 gap-y-3";

const controls: ComponentProps<typeof StateGrid>["rows"] = [
  { name: "Checkbox", render: (props) => <Checkbox aria-label="Checkbox" {...props} /> },
  {
    name: "Checkbox, on",
    render: (props) => <Checkbox aria-label="Checkbox, on" defaultChecked {...props} />,
  },
  {
    name: "Radio",
    render: (props) => (
      <RadioGroup aria-label="Radio">
        <RadioGroupItem value="on" aria-label="Radio" {...props} />
      </RadioGroup>
    ),
  },
  {
    name: "Radio, on",
    render: (props) => (
      <RadioGroup aria-label="Radio, on" defaultValue="on">
        <RadioGroupItem value="on" aria-label="Radio, on" {...props} />
      </RadioGroup>
    ),
  },
  { name: "Switch", render: (props) => <Switch aria-label="Switch" {...props} /> },
  {
    name: "Switch, on",
    render: (props) => <Switch aria-label="Switch, on" defaultChecked {...props} />,
  },
];

export function SelectionSection() {
  const [view, setView] = useState("list");

  return (
    <>
      <Example title="Checkbox">
        <div className={optionsClassName}>
          <Label>
            <Checkbox defaultChecked />
            Checked
          </Label>
          <Label>
            <Checkbox />
            Unchecked
          </Label>
        </div>
      </Example>
      <Example title="Radio">
        <RadioGroup defaultValue="daily" aria-label="Summary email">
          <div className={optionsClassName}>
            <Label>
              <RadioGroupItem value="daily" />
              Daily
            </Label>
            <Label>
              <RadioGroupItem value="weekly" />
              Weekly
            </Label>
          </div>
        </RadioGroup>
      </Example>
      <Example title="Switch">
        <div className={optionsClassName}>
          <Label>
            <Switch defaultChecked />
            On
          </Label>
          <Label>
            <Switch />
            Off
          </Label>
        </div>
      </Example>
      <Example title="Segmented">
        <ToggleGroup
          aria-label="View"
          variant="segmented"
          spacing={0.5}
          deselectable={false}
          value={[view]}
          onValueChange={([value]) => setView(value ?? view)}
        >
          <ToggleGroupItem value="list">List</ToggleGroupItem>
          <ToggleGroupItem value="board">Board</ToggleGroupItem>
          <ToggleGroupItem value="timeline">Timeline</ToggleGroupItem>
        </ToggleGroup>
      </Example>
      <Example title="States">
        <StateGrid
          label="Selection states"
          states={["default", "focus", "disabled", "invalid"]}
          rows={controls}
        />
      </Example>
    </>
  );
}
