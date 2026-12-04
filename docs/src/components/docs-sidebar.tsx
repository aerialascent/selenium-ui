import { Link, NavLink, useLocation } from "react-router"
import {
  Badge,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "selenium-ui"
import pkg from "../../../package.json"
import { docGroups, normalizePath } from "../lib/nav"
import { SearchField } from "./search"

export function DocsSidebar() {
  const { pathname } = useLocation()
  const { setOpenMobile } = useSidebar()
  const current = normalizePath(pathname)

  return (
    <Sidebar resizable defaultWidth={272} aria-label="Documentation" className="sticky top-0 h-svh">
      <SidebarHeader className="gap-3 p-4 pb-2">
        <Link
          to="/"
          onClick={() => setOpenMobile(false)}
          className="flex items-center gap-2 rounded-md px-1 font-semibold text-primary no-underline"
        >
          <span className="text-[17px] tracking-[-0.02em] text-primary">selenium-ui</span>
          <Badge>v{pkg.version}</Badge>
        </Link>
        <SearchField />
      </SidebarHeader>
      <SidebarContent role="navigation" aria-label="Documentation" className="px-4 pb-6">
        {docGroups.map(({ group, entries }) => (
          <SidebarGroup key={group}>
            <SidebarGroupLabel>{group}</SidebarGroupLabel>
            <SidebarMenu>
              {entries.map(({ path, title }) => (
                <SidebarMenuItem key={path}>
                  <SidebarMenuButton
                    render={<NavLink to={path} end />}
                    nativeButton={false}
                    isActive={path === current}
                    aria-current={path === current ? "page" : undefined}
                    onClick={() => setOpenMobile(false)}
                    className="min-h-[34px] text-[14px]"
                  >
                    {title}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
