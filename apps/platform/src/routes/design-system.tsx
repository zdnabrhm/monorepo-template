import { createFileRoute, notFound } from "@tanstack/react-router";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@monorepo/ui/components/sidebar";

import { Page, PageHeader } from "@/components/page";
import { ThemeToggle } from "@/components/theme-toggle";
import { ButtonSection } from "@/modules/design-system/components/button-section";
import { ColorSection } from "@/modules/design-system/components/color-section";
import { ContentSection } from "@/modules/design-system/components/content-section";
import { FeedbackSection } from "@/modules/design-system/components/feedback-section";
import { FieldSection } from "@/modules/design-system/components/field-section";
import { MotionSection } from "@/modules/design-system/components/motion-section";
import { NavigationSection } from "@/modules/design-system/components/navigation-section";
import { OverlaySection } from "@/modules/design-system/components/overlay-section";
import { RuleSection } from "@/modules/design-system/components/rule-section";
import { CurrentSection, SectionNav } from "@/modules/design-system/components/section-nav";
import { SelectionSection } from "@/modules/design-system/components/selection-section";
import { TableSection } from "@/modules/design-system/components/table-section";
import { TypeSection } from "@/modules/design-system/components/type-section";
import { usePinnedStates } from "@/modules/design-system/hooks/use-pinned-states";

const sections = [
  { id: "color", title: "Color", Content: ColorSection },
  { id: "type", title: "Type", Content: TypeSection },
  { id: "buttons", title: "Buttons", Content: ButtonSection },
  { id: "fields", title: "Fields", Content: FieldSection },
  { id: "selection", title: "Selection", Content: SelectionSection },
  { id: "navigation", title: "Navigation", Content: NavigationSection },
  { id: "content", title: "Content", Content: ContentSection },
  { id: "table", title: "Table", Content: TableSection },
  { id: "feedback", title: "Feedback", Content: FeedbackSection },
  { id: "overlays", title: "Overlays", Content: OverlaySection },
  { id: "motion", title: "Motion", Content: MotionSection },
  { id: "rules", title: "Do and don't", Content: RuleSection },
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
  usePinnedStates();

  return (
    <SidebarProvider>
      <SectionNav sections={sections} />
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-20 flex h-11.5 shrink-0 items-center gap-3 border-b bg-background px-4 sm:px-6">
          <SidebarTrigger className="-ml-1.5 pointer-coarse:-ml-2.25" />
          <CurrentSection sections={sections} />
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <Page width="content">
          <PageHeader title="Design system" />
          {sections.map(({ id, title, Content }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="flex scroll-mt-16 flex-col pb-8"
            >
              <h2 id={`${id}-title`} className="pb-3 text-xl font-semibold">
                {title}
              </h2>
              <Content />
            </section>
          ))}
        </Page>
      </SidebarInset>
    </SidebarProvider>
  );
}
