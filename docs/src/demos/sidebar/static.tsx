import {
  IconDashboard,
  IconSettings,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
} from "selenium-ui"

export default function SidebarStatic() {
  return (
    <div className="h-[360px] w-full overflow-hidden rounded-card border-[1.5px] border-elevated-10">
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <span className="px-3 py-2 text-[15px] font-medium">Acme Inc</span>
          </SidebarHeader>
          <SidebarSeparator />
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
          <SidebarFooter>
            <SidebarMenuButton>
              <IconSettings />
              Settings
            </SidebarMenuButton>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="p-4 text-[15px] text-secondary">Page content</SidebarInset>
      </SidebarProvider>
    </div>
  )
}
