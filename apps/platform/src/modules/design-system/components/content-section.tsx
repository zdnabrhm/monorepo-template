import { DotsThreeIcon } from "@phosphor-icons/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@monorepo/ui/components/accordion";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@monorepo/ui/components/avatar";
import { Button } from "@monorepo/ui/components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@monorepo/ui/components/card";

import { Example, ExampleRow } from "./example";

const avatarSizes = ["sm", "default", "lg"] as const;

const samplePhoto =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' fill='slategray'/%3E%3Ccircle cx='4' cy='3' r='1.5' fill='white'/%3E%3Cellipse cx='4' cy='7.5' rx='3' ry='2.5' fill='white'/%3E%3C/svg%3E";

const questions = [
  {
    value: "invite",
    question: "Who can invite people?",
    answer: "Owners and admins can invite people from workspace settings.",
  },
  {
    value: "leave",
    question: "What happens to my tasks when I leave?",
    answer: "They stay in the workspace without an owner until someone takes them.",
  },
];

export function ContentSection() {
  return (
    <>
      <Example title="Card">
        <Card size="sm" className="max-w-sm">
          <CardHeader>
            <CardTitle>Website refresh</CardTitle>
            <CardDescription>12 open tasks, 4 yours</CardDescription>
            <CardAction>
              <Button variant="ghost" size="icon-sm" aria-label="Open project menu">
                <DotsThreeIcon weight="bold" />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>Launch the new home page and pricing before the spring release.</CardContent>
          <CardFooter>
            <Button variant="outline">Open project</Button>
          </CardFooter>
        </Card>
      </Example>
      <Example title="Avatar">
        <ExampleRow>
          {avatarSizes.map((size) => (
            <Avatar key={size} size={size}>
              <AvatarImage src={samplePhoto} alt="Sample photo" />
              <AvatarFallback>SP</AvatarFallback>
            </Avatar>
          ))}
          <Avatar>
            <AvatarImage src="/missing-photo.png" alt="Ada Lovelace, missing photo" />
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <AvatarGroup role="group" aria-label="15 members">
            <Avatar>
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>GH</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>K</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+12</AvatarGroupCount>
          </AvatarGroup>
        </ExampleRow>
      </Example>
      <Example title="Accordion">
        <Accordion className="-my-4" defaultValue={["invite"]}>
          {questions.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Example>
    </>
  );
}
