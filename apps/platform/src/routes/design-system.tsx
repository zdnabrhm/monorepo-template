import { useState } from "react";
import type { ReactNode } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { Alert, AlertDescription, AlertTitle } from "@monorepo/ui/components/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@monorepo/ui/components/alert-dialog";
import { Badge } from "@monorepo/ui/components/badge";
import { Button } from "@monorepo/ui/components/button";
import { Checkbox } from "@monorepo/ui/components/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@monorepo/ui/components/dialog";
import { Field, FieldError, FieldLabel } from "@monorepo/ui/components/field";
import { Input } from "@monorepo/ui/components/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@monorepo/ui/components/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@monorepo/ui/components/sheet";
import { Skeleton } from "@monorepo/ui/components/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@monorepo/ui/components/tabs";
import { Textarea } from "@monorepo/ui/components/textarea";
import { toast } from "@monorepo/ui/components/toast";

import { Page, PageHeader } from "@/components/page";
import { PendingLabel } from "@/components/pending-label";
import { ThemeToggle } from "@/components/theme-toggle";
import { TaskStatus } from "@/modules/tasks/components/task-status";
import { taskStatusSchema } from "@/modules/tasks/schema";

const colors = [
  { name: "background", className: "bg-background" },
  { name: "sidebar", className: "bg-sidebar" },
  { name: "muted", className: "bg-muted" },
  { name: "accent", className: "bg-accent" },
  { name: "border", className: "bg-border" },
  { name: "input", className: "bg-input" },
  { name: "control", className: "bg-control" },
  { name: "muted-foreground", className: "bg-muted-foreground" },
  { name: "foreground", className: "bg-foreground" },
  { name: "primary", className: "bg-primary" },
  { name: "primary-hover", className: "bg-primary-hover" },
  { name: "destructive", className: "bg-destructive" },
  { name: "success", className: "bg-success" },
  { name: "warning", className: "bg-warning" },
  { name: "info", className: "bg-info" },
];

const typeScale = [
  { name: "text-2xl", use: "Page title", className: "text-2xl font-semibold" },
  { name: "text-xl", use: "Panel title", className: "text-xl font-semibold" },
  { name: "text-base", use: "Dialog title", className: "text-base font-semibold" },
  { name: "text-sm", use: "Body, table rows, and section titles", className: "text-sm" },
  { name: "text-2sm", use: "Buttons, tabs, and navigation", className: "text-2sm font-medium" },
  { name: "text-xs", use: "Statuses, dates, and counts", className: "text-xs" },
];

const buttonVariants = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const;

const buttonSizes = ["xs", "sm", "default", "lg"] as const;

const selectItems = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
];

export const Route = createFileRoute("/design-system")({
  beforeLoad: () => {
    if (!import.meta.env.DEV) {
      throw notFound();
    }
  },
  component: DesignSystemPage,
});

function DesignSystemPage() {
  const [completed, setCompleted] = useState(false);

  return (
    <main className="flex min-h-svh">
      <Page width="content">
        <PageHeader title="Design system">
          <ThemeToggle />
        </PageHeader>
        <Section title="Color">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {colors.map((color) => (
              <li key={color.name} className="flex flex-col gap-1 text-xs">
                <span className={`h-10 rounded-md border ${color.className}`} />
                {color.name}
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Type">
          <ul className="flex flex-col gap-2">
            {typeScale.map((step) => (
              <li key={step.name} className="flex items-baseline gap-4">
                <code className="w-20 shrink-0 text-xs text-muted-foreground">{step.name}</code>
                <span className={step.className}>{step.use}</span>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Buttons">
          <Row>
            {buttonVariants.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </Row>
          <Row>
            {buttonSizes.map((size) => (
              <Button key={size} size={size} variant="outline">
                {size}
              </Button>
            ))}
            <Button size="icon" variant="outline" aria-label="Delete">
              <TrashIcon />
            </Button>
          </Row>
          <Row>
            <Button>
              <PlusIcon data-icon="inline-start" />
              With icon
            </Button>
            <Button disabled>Disabled</Button>
            <Button disabled aria-busy>
              <PendingLabel pending>Saving</PendingLabel>
            </Button>
          </Row>
        </Section>
        <Section title="Fields">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="sample-input">Input</FieldLabel>
              <Input id="sample-input" placeholder="Placeholder" />
            </Field>
            <Field>
              <FieldLabel htmlFor="sample-select">Select</FieldLabel>
              <Select items={selectItems} defaultValue="newest">
                <SelectTrigger id="sample-select" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {selectItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field data-invalid>
              <FieldLabel htmlFor="sample-invalid">Invalid</FieldLabel>
              <Input id="sample-invalid" aria-invalid aria-describedby="sample-invalid-error" />
              <FieldError id="sample-invalid-error">Enter a title.</FieldError>
            </Field>
            <Field data-disabled>
              <FieldLabel htmlFor="sample-disabled">Disabled</FieldLabel>
              <Input id="sample-disabled" disabled defaultValue="Not editable" />
            </Field>
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="sample-textarea">Textarea</FieldLabel>
              <Textarea id="sample-textarea" />
            </Field>
          </div>
        </Section>
        <Section title="Selection and status">
          <Row>
            <Checkbox aria-label="Square checkbox" defaultChecked />
            <span className="group/row flex" data-completed={completed ? "" : undefined}>
              <Checkbox
                variant="round"
                aria-label="Round checkbox"
                checked={completed}
                onCheckedChange={(checked) => setCompleted(checked === true)}
              />
            </span>
            {taskStatusSchema.options.map((status) => (
              <TaskStatus key={status} status={status} />
            ))}
          </Row>
          <Row>
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </Row>
          <Tabs defaultValue="first">
            <TabsList>
              <TabsTrigger value="first">First</TabsTrigger>
              <TabsTrigger value="second">Second</TabsTrigger>
            </TabsList>
            <TabsContent value="first">First panel</TabsContent>
            <TabsContent value="second">Second panel</TabsContent>
          </Tabs>
        </Section>
        <Section title="Feedback">
          <Alert>
            <AlertTitle>Default alert</AlertTitle>
            <AlertDescription>Something worth knowing.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>Destructive alert</AlertTitle>
            <AlertDescription>Something failed.</AlertDescription>
          </Alert>
          <Skeleton className="h-4 w-48" />
          <Row>
            <Button variant="outline" onClick={() => toast.success("Changes saved")}>
              Success toast
            </Button>
            <Button variant="outline" onClick={() => toast.error("Could not save changes")}>
              Error toast
            </Button>
          </Row>
        </Section>
        <Section title="Overlays">
          <Row>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>Dialog</DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dialog</DialogTitle>
                  <DialogDescription>Opens in 260ms and closes in 150ms.</DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="outline" />}>
                Alert dialog
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete this item?</AlertDialogTitle>
                  <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>Sheet</SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Sheet</SheetTitle>
                  <SheetDescription>Opens in 340ms and closes in 160ms.</SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </Row>
        </Section>
      </Page>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 border-t pt-4.5">
      <h2 className="text-sm font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>;
}
