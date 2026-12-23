import { Calendar } from "@monorepo/ui/components/calendar";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@monorepo/ui/components/combobox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldTitle,
} from "@monorepo/ui/components/field";
import { Input } from "@monorepo/ui/components/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@monorepo/ui/components/select";
import { Slider } from "@monorepo/ui/components/slider";
import { Textarea } from "@monorepo/ui/components/textarea";

import { Example } from "./example";
import { StateGrid } from "./state-grid";

const sortOptions = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
];

const people = [
  { label: "Ada Lovelace", value: "ada" },
  { label: "Grace Hopper", value: "grace" },
  { label: "Katherine Johnson", value: "katherine" },
  { label: "Margaret Hamilton", value: "margaret" },
];

const today = new Date().toLocaleDateString("en-CA");

export function FieldSection() {
  return (
    <>
      <Example title="Types">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="sample-input">Input</FieldLabel>
            <Input id="sample-input" placeholder="Placeholder" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sample-select">Select</FieldLabel>
            <Select items={sortOptions} defaultValue="newest">
              <SelectTrigger id="sample-select" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="sample-combobox">Combobox</FieldLabel>
            <Combobox>
              <ComboboxInput id="sample-combobox" placeholder="Search people" />
              <ComboboxContent>
                <ComboboxEmpty>No people match.</ComboboxEmpty>
                <ComboboxList>
                  {people.map((person) => (
                    <ComboboxItem key={person.value} value={person.value} label={person.label}>
                      {person.label}
                    </ComboboxItem>
                  ))}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>
          <Field>
            <FieldTitle>Slider</FieldTitle>
            <Slider defaultValue={[40]} thumbLabels={["Slider"]} />
          </Field>
          <Field className="sm:col-span-2">
            <FieldLabel htmlFor="sample-textarea">Textarea</FieldLabel>
            <Textarea id="sample-textarea" placeholder="Grows as you type" />
          </Field>
        </div>
      </Example>
      <Example title="States">
        <StateGrid
          label="Field states"
          states={["default", "focus", "disabled", "invalid"]}
          rows={[
            {
              name: "Input",
              render: (props) => (
                <Input className="w-28" aria-label="Title" defaultValue="Invoice" {...props} />
              ),
            },
            {
              name: "Select",
              render: ({ disabled, ...props }) => (
                <Select items={sortOptions} defaultValue="newest" disabled={disabled}>
                  <SelectTrigger className="w-32" aria-label="Sort" {...props}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {sortOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              ),
            },
          ]}
        />
      </Example>
      <Example title="Help and errors">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="sample-description">Password</FieldLabel>
            <Input
              id="sample-description"
              type="password"
              autoComplete="off"
              aria-describedby="sample-description-text"
            />
            <FieldDescription id="sample-description-text">
              Use 8 to 128 characters.
            </FieldDescription>
          </Field>
          <Field data-invalid>
            <FieldLabel htmlFor="sample-invalid">Title</FieldLabel>
            <Input id="sample-invalid" aria-invalid aria-describedby="sample-invalid-error" />
            <FieldError id="sample-invalid-error">Enter a title.</FieldError>
          </Field>
        </div>
      </Example>
      <Example title="Long text">
        <div className="max-w-64">
          <Field data-invalid>
            <FieldLabel htmlFor="sample-long">
              Email address for invoices, receipts, and payment reminders
            </FieldLabel>
            <Input
              id="sample-long"
              aria-invalid
              aria-describedby="sample-long-error"
              defaultValue="accounts-payable.international@a-very-long-company-name.example"
            />
            <FieldError id="sample-long-error">
              accounts-payable.international@a-very-long-company-name.example is already in use.
            </FieldError>
          </Field>
        </div>
      </Example>
      <Example title="Calendar">
        <Calendar className="-m-3" defaultValue={today} />
      </Example>
    </>
  );
}
