import type { ReactNode } from "react"
import { cn } from "selenium-ui"
import { Caption } from "./layout"

type ExampleProps = {
  label?: string
  column?: boolean
  flush?: boolean
  className?: string
  children: ReactNode
}

export function Example({ label, column = false, flush = false, className, children }: ExampleProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && <Caption>{label}</Caption>}
      <div
        className={cn(
          "flex flex-wrap items-center gap-3 overflow-x-auto rounded-card bg-elevated-5 p-5",
          column && "flex-col items-start",
          flush && "relative block overflow-hidden p-0",
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}
