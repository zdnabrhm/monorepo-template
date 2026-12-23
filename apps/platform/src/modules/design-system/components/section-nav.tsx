import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@monorepo/ui/components/sidebar";

import { useActiveSection } from "../hooks/use-active-section";

type Props = {
  sections: ReadonlyArray<{ id: string; title: string }>;
};

export function CurrentSection({ sections }: Props) {
  const activeId = useActiveSection(sections);

  return (
    <span className="text-2sm font-medium md:hidden">
      {sections.find((section) => section.id === activeId)?.title}
    </span>
  );
}

export function SectionNav({ sections }: Props) {
  const activeId = useActiveSection(sections);
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link to="/" />}>
              <ArrowLeftIcon />
              <span>Back to app</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Sections">
          <SidebarGroup>
            <SidebarMenu>
              {sections.map((section) => (
                <SidebarMenuItem key={section.id}>
                  <SidebarMenuButton
                    isActive={section.id === activeId}
                    aria-current={section.id === activeId ? "location" : undefined}
                    render={<a href={`#${section.id}`} onClick={() => setOpenMobile(false)} />}
                  >
                    <span>{section.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </nav>
      </SidebarContent>
    </Sidebar>
  );
}
