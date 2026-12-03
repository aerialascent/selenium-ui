import { SidebarNav } from "./sidebar-nav"

export function Sidebar({ activeId }: { activeId: string }) {
  return (
    <aside className="fixed top-14 bottom-0 left-0 z-20 hidden w-64 overflow-y-auto border-r-[1.5px] border-elevated-10 px-4 py-6 lg:block">
      <SidebarNav activeId={activeId} />
    </aside>
  )
}
