import { useEffect, useRef } from "react"
import { groupedSections } from "../sections"

type SidebarNavProps = {
  activeId: string
  onNavigate?: () => void
}

export function SidebarNav({ activeId, onNavigate }: SidebarNavProps) {
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    navRef.current?.querySelector("[data-active]")?.scrollIntoView({ block: "nearest" })
  }, [activeId])

  return (
    <nav ref={navRef} aria-label="Components" className="flex flex-col gap-6">
      {groupedSections.map(({ group, sections }) => (
        <div key={group} className="flex flex-col gap-1">
          <span className="px-3 pb-1 text-[13px] leading-none tracking-wide text-tertiary uppercase">{group}</span>
          {sections.map(({ id, title }) => {
            const active = id === activeId
            return (
              <a
                key={id}
                href={`#${id}`}
                data-active={active || undefined}
                aria-current={active ? "location" : undefined}
                onClick={onNavigate}
                className="rounded-mid px-3 py-2 text-[15px] leading-none text-secondary no-underline transition-colors hover:bg-elevated-7 data-[active]:bg-elevated-10 data-[active]:text-primary"
              >
                {title}
              </a>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
