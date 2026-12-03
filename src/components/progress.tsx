import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cx } from "../lib/cx"
import { fillColors, type ThemeColor } from "../lib/colors"

export type ProgressProps = Omit<ProgressPrimitive.Root.Props, "children"> & {
  label?: string
  color?: ThemeColor
  trackClassName?: string
  indicatorClassName?: string
}

const trackClasses = "relative h-[8px] w-full overflow-hidden rounded-full bg-elevated-10"
const indicatorClasses =
  "h-full rounded-full transition-[width] duration-200 data-[indeterminate]:w-[40%] data-[indeterminate]:animate-pulse"

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  { className, label, color = "primary", trackClassName, indicatorClassName, ...rest },
  ref
) {
  return (
    <ProgressPrimitive.Root
      aria-label={label}
      {...rest}
      ref={ref}
      className={cx("flex w-full flex-col", className)}
    >
      <ProgressPrimitive.Track className={cx(trackClasses, trackClassName)}>
        <ProgressPrimitive.Indicator
          className={cx([indicatorClasses, fillColors[color]], indicatorClassName)}
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  )
})
