import { SidebarInset, SidebarProvider, Toaster, ToastProvider, TooltipProvider } from "selenium-ui"
import { AppSidebar } from "./layout/sidebar"
import { TopBar } from "./layout/top-bar"
import { groupedSections, sectionIds } from "./sections"
import { GroupHeading, Section } from "./ui"
import { useActiveSection } from "./use-active-section"

export function App() {
  const activeId = useActiveSection(sectionIds)

  return (
    <ToastProvider>
      <TooltipProvider>
        <SidebarProvider className="h-auto min-h-svh items-start">
          <AppSidebar activeId={activeId} />
          <SidebarInset className="isolate">
            <TopBar />
            <div className="mx-auto flex max-w-[920px] flex-col gap-20 px-6 pt-12 pb-32 sm:px-10">
              {groupedSections.map(({ group, sections }) => (
                <div key={group} className="flex flex-col gap-16">
                  <GroupHeading>{group}</GroupHeading>
                  {sections.map(({ id, title, component: Component }) => (
                    <Section key={id} id={id} title={title}>
                      <Component />
                    </Section>
                  ))}
                </div>
              ))}
            </div>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </ToastProvider>
  )
}
