import {
  Button,
  IconDashboard,
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from "selenium-ui"

function Controls() {
  const { open, setOpen, isMobile } = useSidebar()

  return (
    <div className="flex flex-col items-start gap-3 p-4">
      <p className="text-[15px] text-secondary">
        {isMobile ? "Mobile (sheet)" : open ? "Expanded" : "Collapsed"}
      </p>
      <Button onClick={() => setOpen(!open)}>{open ? "Collapse" : "Expand"}</Button>
    </div>
  )
}

export default function UseSidebarDemo() {
  return (
    <div className="h-[320px] w-full overflow-hidden rounded-card border-[1.5px] border-elevated-10">
      <SidebarProvider shortcut={false}>
        <Sidebar collapsible>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <IconDashboard />
                  Dashboard
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <Controls />
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
