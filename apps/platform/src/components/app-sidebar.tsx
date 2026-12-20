import type { ComponentProps } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { CheckSquareIcon, HouseIcon, RowsIcon } from "@phosphor-icons/react";

import { NavUser } from "@/components/nav-user";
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
              size="lg"
              render={<Link to="/" activeOptions={{ exact: true }} onClick={closeMenu} />}
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <RowsIcon />
              </div>
              <span className="font-semibold">Platform</span>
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
                    search={{
                      search: "",
                      status: "all",
                      sort: "createdAt",
                      order: "desc",
                      page: 1,
                      pageSize: 10,
                    }}
                  />
                }
              >
                <CheckSquareIcon />
                <span>Tasks</span>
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
