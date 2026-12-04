import { useState } from "react"
import {
  IconCalendar,
  IconDashboard,
  IconInbox,
  IconSettings,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "selenium-ui"

const items = [
  { title: "Dashboard", icon: IconDashboard },
  { title: "Inbox", icon: IconInbox, badge: "12" },
  { title: "Calendar", icon: IconCalendar },
  { title: "Settings", icon: IconSettings },
]

export default function SidebarBasic() {
  const [active, setActive] = useState("Dashboard")

  return (
    <div className="h-[480px] w-full overflow-hidden rounded-card border-[1.5px] border-elevated-10">
      <SidebarProvider shortcut={false}>
        <Sidebar collapsible>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Application</SidebarGroupLabel>
              <SidebarMenu>
                {items.map(({ title, icon: Icon, badge }) => (
                  <SidebarMenuItem key={title}>
                    <SidebarMenuButton isActive={active === title} onClick={() => setActive(title)}>
                      <Icon />
                      {title}
                      {badge ? <SidebarMenuBadge>{badge}</SidebarMenuBadge> : null}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <div className="flex h-14 flex-none items-center gap-2 border-b-[1.5px] border-elevated-10 px-3">
            <SidebarTrigger />
            <span className="text-[15px] text-secondary">{active}</span>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
