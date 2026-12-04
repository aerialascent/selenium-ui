import { useState } from "react"
import {
  IconDashboard,
  IconInbox,
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "selenium-ui"

export default function SidebarResizable() {
  const [width, setWidth] = useState(240)

  return (
    <div className="h-[320px] w-full overflow-hidden rounded-card border-[1.5px] border-elevated-10">
      <SidebarProvider>
        <Sidebar resizable defaultWidth={240} minWidth={180} maxWidth={400} onWidthChange={setWidth}>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <IconDashboard />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <IconInbox />
                  Inbox
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="p-4 text-[15px] text-secondary">
          Drag the edge, use the arrow keys, or double-click to reset. Width: {width}px
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
