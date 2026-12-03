import type { ReactNode } from "react"
import { Separator } from "selenium-ui"

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

export function GroupHeading({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-[14px] leading-none tracking-wide text-tertiary uppercase">{children}</span>
      <Separator />
    </div>
  )
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-20 flex-col gap-6">
      <h2 id={`${id}-title`} className="sl-title">
        {title}
      </h2>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  )
}
