import * as React from "react"
import { cn } from "../lib/cx"
import { IconCheck, IconCopy, IconLink } from "./icons"

export type CopyIconProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
  check: boolean
  link?: boolean
}

const layerClasses =
  "absolute flex transition-[scale,opacity] duration-[250ms] [&_svg]:size-[18px] [&_svg]:will-change-transform"
const idleLayerClasses = "opacity-100 group-data-[check]:scale-[0.4] group-data-[check]:opacity-0"
const checkLayerClasses = "scale-[0.4] opacity-0 group-data-[check]:scale-100 group-data-[check]:opacity-100"

export const CopyIcon = React.forwardRef<HTMLDivElement, CopyIconProps>(function CopyIcon(
  { check, link = false, className, ...rest },
  ref
) {
  return (
    <div
      {...rest}
      ref={ref}
      data-check={check || undefined}
      className={cn("group relative flex h-[18px] w-[18px] items-center justify-center", className)}
    >
      <div className={cn(layerClasses, idleLayerClasses)}>{link ? <IconLink /> : <IconCopy />}</div>
      <div className={cn(layerClasses, checkLayerClasses)}>
        <IconCheck />
      </div>
    </div>
  )
})
