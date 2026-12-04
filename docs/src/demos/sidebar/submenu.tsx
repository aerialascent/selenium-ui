import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
  IconFolder,
  IconInbox,
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuChevron,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "selenium-ui"

const projects = ["Design system", "Marketing site", "Mobile app"]

export default function SidebarSubmenu() {
  return (
    <div className="h-[360px] w-full overflow-hidden rounded-card border-[1.5px] border-elevated-10">
      <SidebarProvider shortcut={false}>
        <Sidebar collapsible>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <IconInbox />
                  Inbox
                </SidebarMenuButton>
              </SidebarMenuItem>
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
                          <SidebarMenuSubButton>{project}</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsiblePanel>
                </Collapsible>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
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
