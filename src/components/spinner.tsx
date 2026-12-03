import * as React from "react"
import { cn } from "../lib/cx"
import { IconLoader } from "./icons"

export type SpinnerProps = Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
  size?: number
}

const spinnerClasses =
  "flex will-change-transform animate-sl-spin motion-reduce:animate-none [&_svg]:size-[var(--sl-size)] [&_svg]:text-[inherit]"

export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(function Spinner(
  { size = 24, className, style, ...rest },
  ref
) {
  return (
    <div
      {...rest}
      ref={ref}
      className={cn("flex", className)}
      style={{ "--sl-size": `${size}px`, ...style } as React.CSSProperties}
    >
      <span className={spinnerClasses}>
        <IconLoader />
      </span>
    </div>
  )
})
