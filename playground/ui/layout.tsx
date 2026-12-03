import type { ReactNode } from "react"
import { cn } from "selenium-ui"

const gridColumns = {
  sm: "grid-cols-[repeat(auto-fill,minmax(min(110px,100%),1fr))]",
  md: "grid-cols-[repeat(auto-fill,minmax(min(180px,100%),1fr))]",
  lg: "grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))]",
} as const

export type GridMin = keyof typeof gridColumns

type LayoutProps = {
  children: ReactNode
  className?: string
}

export function Caption({ children }: { children: ReactNode }) {
  return <span className="text-[14px] leading-none text-tertiary">{children}</span>
}

export function Stack({ children, className }: LayoutProps) {
  return <div className={cn("flex w-full flex-col gap-3", className)}>{children}</div>
}

export function Row({ children, className }: LayoutProps) {
  return <div className={cn("flex flex-wrap items-center gap-3", className)}>{children}</div>
}

export function Grid({ children, className, min = "md" }: LayoutProps & { min?: GridMin }) {
  return <div className={cn("grid w-full gap-x-4 gap-y-5", gridColumns[min], className)}>{children}</div>
}

export function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      <Caption>{label}</Caption>
      {children}
    </div>
  )
}
