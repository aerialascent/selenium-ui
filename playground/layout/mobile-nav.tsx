import { useState } from "react"
import { Button, IconChevronDown, Popover, PopoverContent, PopoverTrigger } from "selenium-ui"
import { SidebarNav } from "./sidebar-nav"

export function MobileNav({ activeId }: { activeId: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button />}>
          Menu
          <IconChevronDown />
        </PopoverTrigger>
        <PopoverContent align="start" className="max-h-[70vh] w-64 overflow-y-auto">
          <SidebarNav activeId={activeId} onNavigate={() => setOpen(false)} />
        </PopoverContent>
      </Popover>
    </div>
  )
}
