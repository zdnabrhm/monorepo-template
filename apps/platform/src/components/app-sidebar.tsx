import type { ComponentProps } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { CheckSquareIcon, HouseIcon, PaletteIcon } from "@phosphor-icons/react";

import { NavUser } from "@/components/nav-user";
import { ProductMark } from "@/components/product-mark";
import { defaultTaskListParams } from "@/modules/tasks/schema";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@monorepo/ui/components/sidebar";

type AppSidebarProps = ComponentProps<typeof Sidebar> & {
  user: {
    name: string;
    email: string;
    image?: string | null;
  };
};

export function AppSidebar({ user, ...props }: AppSidebarProps) {
  const { setOpenMobile } = useSidebar();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  function closeMenu() {
    setOpenMobile(false);
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link to="/" activeOptions={{ exact: true }} onClick={closeMenu} />}
            >
              <ProductMark />
              <span className="font-semibold">Monorepo</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={pathname === "/"}
                tooltip="Dashboard"
                render={<Link to="/" activeOptions={{ exact: true }} onClick={closeMenu} />}
              >
                <HouseIcon />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={pathname === "/tasks" || pathname.startsWith("/tasks/")}
                tooltip="Tasks"
                render={
                  <Link
                    onClick={closeMenu}
                    activeOptions={{ includeSearch: false }}
                    to="/tasks"
                    search={defaultTaskListParams}
                  />
                }
              >
                <CheckSquareIcon />
                <span>Tasks</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="Design system"
                render={<Link to="/design-system" onClick={closeMenu} />}
              >
                <PaletteIcon />
                <span>Design system</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
