import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSearch,
  useSidebar,
} from "selenium-ui"
import { groupedSections } from "../sections"

export function AppSidebar({ activeId }: { activeId: string }) {
  const { setOpenMobile, isMobile, openMobile } = useSidebar()
  const [query, setQuery] = useState("")
  const contentRef = useRef<HTMLDivElement | null>(null)
  // The mobile Sheet mounts its content late, so also scroll when the node attaches.
  const attachContent = useCallback((node: HTMLDivElement | null) => {
    contentRef.current = node
    node?.querySelector("[data-active]")?.scrollIntoView({ block: "nearest" })
  }, [])

  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return groupedSections
    return groupedSections
      .map(({ group, sections }) => ({
        group,
        sections: sections.filter(({ title }) => title.toLowerCase().includes(needle)),
      }))
      .filter(({ sections }) => sections.length > 0)
  }, [query])

  useEffect(() => {
    contentRef.current?.querySelector("[data-active]")?.scrollIntoView({ block: "nearest" })
  }, [activeId, isMobile, openMobile])

  return (
    <Sidebar resizable className="sticky top-0 h-svh" aria-label="Playground">
      <SidebarHeader className="p-4 pb-2">
        <SidebarSearch
          aria-label="Filter components"
          placeholder="Filter components"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </SidebarHeader>
      <SidebarContent ref={attachContent} role="navigation" aria-label="Components" className="px-4 pb-6">
        {groups.length === 0 ? (
          <p className="px-3 py-2 text-[14px] text-tertiary">No components match “{query}”.</p>
        ) : (
          groups.map(({ group, sections }) => (
            <SidebarGroup key={group}>
              <SidebarGroupLabel>{group}</SidebarGroupLabel>
              <SidebarMenu>
                {sections.map(({ id, title }) => (
                  <SidebarMenuItem key={id}>
                    <SidebarMenuButton
                      render={<a href={`#${id}`} />}
                      nativeButton={false}
                      isActive={id === activeId}
                      aria-current={id === activeId ? "location" : undefined}
                      onClick={() => setOpenMobile(false)}
                      className="min-h-[36px]"
                    >
                      {title}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))
        )}
      </SidebarContent>
    </Sidebar>
  )
}
