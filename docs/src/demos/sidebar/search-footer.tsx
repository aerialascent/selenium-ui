import { useState } from "react"
import {
  Avatar,
  AvatarFallback,
  IconCalendar,
  IconDashboard,
  IconInbox,
  IconUsers,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuLabel,
  SidebarProvider,
  SidebarSearch,
  SidebarTrigger,
} from "selenium-ui"

const items = [
  { title: "Dashboard", icon: IconDashboard },
  { title: "Inbox", icon: IconInbox },
  { title: "Calendar", icon: IconCalendar },
  { title: "Team", icon: IconUsers },
]

export default function SidebarSearchFooter() {
  const [query, setQuery] = useState("")
  const needle = query.trim().toLowerCase()

  return (
    <div className="h-[400px] w-full overflow-hidden rounded-card border-[1.5px] border-elevated-10">
      <SidebarProvider shortcut={false}>
        <Sidebar collapsible>
          <SidebarHeader>
            <SidebarSearch
              aria-label="Search the menu"
              placeholder="Search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {items
                .filter(({ title }) => title.toLowerCase().includes(needle))
                .map(({ title, icon: Icon }) => (
                  <SidebarMenuItem key={title}>
                    <SidebarMenuButton>
                      <Icon />
                      {title}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenuButton className="min-h-[48px]">
              <Avatar size="sm">
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <SidebarMenuLabel>Ada Lovelace</SidebarMenuLabel>
            </SidebarMenuButton>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="p-3">
            <SidebarTrigger />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
