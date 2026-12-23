import { PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { Button } from "@monorepo/ui/components/button";

import { PendingLabel } from "@/components/pending-label";
import { Example, ExampleRow } from "./example";
import { StateGrid } from "./state-grid";

const variants = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const;

const sizes = ["xs", "sm", "default", "lg"] as const;

const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const;

export function ButtonSection() {
  return (
    <>
      <Example title="Variants">
        <StateGrid
          label="Button states"
          states={["default", "hover", "focus", "pressed", "disabled"]}
          rows={variants.map((variant) => ({
            name: variant,
            render: (props) => (
              <Button variant={variant} {...props}>
                Save draft
              </Button>
            ),
          }))}
        />
      </Example>
      <Example title="Sizes">
        <ExampleRow>
          {sizes.map((size) => (
            <Button key={size} size={size} variant="outline">
              {size}
            </Button>
          ))}
          {iconSizes.map((size) => (
            <Button key={size} size={size} variant="outline" aria-label={`Delete, ${size}`}>
              <TrashIcon />
            </Button>
          ))}
        </ExampleRow>
      </Example>
      <Example title="Icon and loading">
        <ExampleRow>
          <Button>
            <PlusIcon data-icon="inline-start" />
            Add project
          </Button>
          <Button disabled aria-busy>
            <PendingLabel pending>Saving</PendingLabel>
          </Button>
        </ExampleRow>
      </Example>
      <Example title="Long label">
        <div className="max-w-64">
          <Button variant="outline" className="max-w-full">
            <span className="truncate">Move to Website refresh and brand guidelines</span>
          </Button>
        </div>
      </Example>
    </>
  );
}
