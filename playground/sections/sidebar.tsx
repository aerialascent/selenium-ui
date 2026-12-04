import { useState } from "react"
import {
  Avatar,
  AvatarFallback,
  Card,
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconCalendar,
  IconChevronsUpDown,
  IconDashboard,
  IconFolder,
  IconInbox,
  IconLogOut,
  IconSettings,
  IconSparkles,
  IconUsers,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuChevron,
  SidebarMenuItem,
  SidebarMenuLabel,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarSearch,
  SidebarSeparator,
  SidebarTrigger,
} from "selenium-ui"
import { Example } from "../ui"

const platform = [
  { title: "Dashboard", icon: IconDashboard },
  { title: "Inbox", icon: IconInbox, badge: "12" },
  { title: "Calendar", icon: IconCalendar },
  { title: "Team", icon: IconUsers },
]
const projects = ["Design system", "Marketing site", "Mobile app"]

export function SidebarSection() {
  const [active, setActive] = useState("Dashboard")
  const [query, setQuery] = useState("")
  const needle = query.trim().toLowerCase()
  const visible = platform.filter(({ title }) => title.toLowerCase().includes(needle))

  return (
    <>
      <Example label="collapsible to an icon rail, search, submenu, footer menu">
        <div className="h-[520px] w-full overflow-hidden rounded-card border-[1.5px] border-elevated-10">
          <SidebarProvider shortcut={false}>
            <Sidebar collapsible resizable defaultWidth={240}>
              <SidebarHeader>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<SidebarMenuButton className="min-h-[48px]" />}>
                    <IconSparkles />
                    <SidebarMenuLabel>Acme Inc</SidebarMenuLabel>
                    <IconChevronsUpDown className="ms-auto group-data-[collapsed]/sidebar:hidden" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuItem>Acme Inc</DropdownMenuItem>
                    <DropdownMenuItem>Monsters Co.</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <SidebarSearch
                  aria-label="Search the menu"
                  placeholder="Search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </SidebarHeader>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Platform</SidebarGroupLabel>
                  <SidebarMenu>
                    {visible.map(({ title, icon: Icon, badge }) => (
                      <SidebarMenuItem key={title}>
                        <SidebarMenuButton isActive={active === title} onClick={() => setActive(title)}>
                          <Icon />
                          {title}
                          {badge ? <SidebarMenuBadge>{badge}</SidebarMenuBadge> : null}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                    {!needle || "projects".includes(needle) ? (
                      <SidebarMenuItem>
                        <Collapsible defaultOpen>
                          <CollapsibleTrigger render={<SidebarMenuButton />}>
                            <IconFolder />
                            Projects
                            <SidebarMenuChevron />
                          </CollapsibleTrigger>
                          <CollapsiblePanel>
                            <SidebarMenuSub>
                              {projects.map((project) => (
                                <SidebarMenuSubItem key={project}>
                                  <SidebarMenuSubButton
                                    isActive={active === project}
                                    onClick={() => setActive(project)}
                                  >
                                    {project}
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsiblePanel>
                        </Collapsible>
                      </SidebarMenuItem>
                    ) : null}
                  </SidebarMenu>
                </SidebarGroup>
                <SidebarSeparator />
                <SidebarGroup>
                  <SidebarGroupLabel>Account</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <IconSettings />
                        Settings
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarContent>
              <SidebarFooter>
                <DropdownMenu>
                  <DropdownMenuTrigger render={<SidebarMenuButton className="min-h-[48px]" />}>
                    <Avatar size="sm">
                      <AvatarFallback>AL</AvatarFallback>
                    </Avatar>
                    <SidebarMenuLabel>Ada Lovelace</SidebarMenuLabel>
                    <IconChevronsUpDown className="ms-auto group-data-[collapsed]/sidebar:hidden" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" side="right">
                    <DropdownMenuItem>
                      <IconSettings /> Account
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem destructive>
                      <IconLogOut /> Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </SidebarFooter>
            </Sidebar>
            <SidebarInset>
              <div className="flex h-14 flex-none items-center gap-2 border-b-[1.5px] border-elevated-10 px-3">
                <SidebarTrigger />
                <span className="text-[15px] text-secondary">{active}</span>
              </div>
              <div className="grid flex-1 grid-cols-1 gap-4 overflow-y-auto p-4 sm:grid-cols-2">
                <Card className="p-4">Toggle the sidebar with the button, or press Cmd/Ctrl+B on a page with one provider.</Card>
                <Card className="p-4">Below 768px it becomes a Sheet.</Card>
              </div>
            </SidebarInset>
          </SidebarProvider>
        </div>
      </Example>
    </>
  )
}
