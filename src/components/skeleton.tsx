import * as React from "react"
import { cn } from "../lib/cx"

export type SkeletonProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
  width?: string
  height?: string
}

const skeletonClasses =
  "sl-skeleton h-full w-full animate-sl-skeleton rounded-[12px] bg-elevated-10 bg-no-repeat bg-[linear-gradient(90deg,transparent,var(--sl-elevated-10),transparent)] [background-size:var(--sl-shimmer-size)_var(--sl-shimmer-size)] motion-reduce:animate-none motion-reduce:bg-none"

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { className, width, height, style, ...rest },
  ref
) {
  return (
    <div
      {...rest}
      ref={ref}
      className={cn(skeletonClasses, className)}
      style={{ width, height, ...style }}
    />
  )
})
