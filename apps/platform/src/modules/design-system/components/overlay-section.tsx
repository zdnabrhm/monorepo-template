import { useState } from "react";
import { CopyIcon, DotsThreeIcon, PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react";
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
import { Button } from "@monorepo/ui/components/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@monorepo/ui/components/command";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@monorepo/ui/components/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@monorepo/ui/components/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@monorepo/ui/components/dropdown-menu";
import { Field, FieldLabel } from "@monorepo/ui/components/field";
import { Input } from "@monorepo/ui/components/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@monorepo/ui/components/popover";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@monorepo/ui/components/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@monorepo/ui/components/tooltip";

import { Example, ExampleRow } from "./example";

export function OverlaySection() {
  return (
    <>
      <Example title="Modal">
        <ExampleRow>
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Rename project</DialogTitle>
                <DialogDescription>Everyone in the workspace sees this name.</DialogDescription>
              </DialogHeader>
              <Field>
                <FieldLabel htmlFor="sample-project">Name</FieldLabel>
                <Input id="sample-project" defaultValue="Website refresh" />
              </Field>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
                <DialogClose render={<Button />}>Save name</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline" />}>
              Open alert dialog
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this project?</AlertDialogTitle>
                <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Open sheet</SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Project details</SheetTitle>
                <SheetDescription>Use a sheet to keep the page visible.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <Drawer>
            <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Share project</DrawerTitle>
                <DrawerDescription>Swipe down to close it on a phone.</DrawerDescription>
              </DrawerHeader>
              <DrawerFooter className="mt-4">
                <DrawerClose render={<Button />}>Copy link</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
          <CommandMenu />
        </ExampleRow>
      </Example>
      <Example title="Anchored">
        <ExampleRow>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              <DotsThreeIcon data-icon="inline-start" weight="bold" />
              Open menu
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-40">
              <DropdownMenuItem>
                <PencilSimpleIcon />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CopyIcon />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">
                <TrashIcon />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
            <PopoverContent align="start">
              <PopoverHeader>
                <PopoverTitle>Shared with 4 people</PopoverTitle>
                <PopoverDescription>Only members can edit.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>Hover for tooltip</TooltipTrigger>
            <TooltipContent>Opens on hover and focus</TooltipContent>
          </Tooltip>
        </ExampleRow>
      </Example>
    </>
  );
}

function CommandMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open command menu
      </Button>
      <CommandDialog
        title="Command menu"
        description="Search for a command."
        open={open}
        onOpenChange={setOpen}
      >
        <Command onAction={() => setOpen(false)}>
          <CommandInput placeholder="Search commands" />
          <CommandList>
            <CommandGroup heading="Tasks">
              <CommandItem value="create-task">Create task</CommandItem>
              <CommandItem value="show-overdue">Show overdue tasks</CommandItem>
            </CommandGroup>
            <CommandGroup heading="Account">
              <CommandItem value="open-settings">Open settings</CommandItem>
              <CommandItem value="sign-out">Sign out</CommandItem>
            </CommandGroup>
          </CommandList>
          <CommandEmpty>No commands match.</CommandEmpty>
        </Command>
      </CommandDialog>
    </>
  );
}
