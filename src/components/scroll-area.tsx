import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cx } from "../lib/cx"
import { focusRing, ringColorClass, type RingProps } from "../lib/styles/ring"

export type ScrollAreaProps = Omit<ScrollAreaPrimitive.Root.Props, "children"> &
  RingProps & {
    children?: React.ReactNode
    /** Which scrollbars to render. Defaults to `vertical`. */
    scrollbars?: "vertical" | "horizontal" | "both"
    viewportClassName?: string
  }

const scrollbar =
  "flex touch-none select-none p-[2px] opacity-0 transition-opacity duration-200 data-[hovering]:opacity-100 data-[scrolling]:opacity-100 data-[orientation=vertical]:w-[10px] data-[orientation=horizontal]:h-[10px] data-[orientation=horizontal]:flex-col"

const thumb =
  "relative flex-1 rounded-full bg-elevated-30 transition-colors duration-200 hover:bg-elevated-40 data-[orientation=vertical]:w-full data-[orientation=horizontal]:h-full"

export const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(function ScrollArea(
  { scrollbars = "vertical", ringColor, className, viewportClassName, children, ...rest },
  ref
) {
  const vertical = scrollbars !== "horizontal"
  const horizontal = scrollbars !== "vertical"

  return (
    <ScrollAreaPrimitive.Root
      ref={ref}
      className={cx(["sl-scroll-area relative overflow-hidden", ringColorClass(ringColor)], className)}
      {...rest}
    >
      <ScrollAreaPrimitive.Viewport
        className={cx(["size-full rounded-[inherit]", focusRing], viewportClassName)}
      >
        <ScrollAreaPrimitive.Content>{children}</ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      {vertical ? (
        <ScrollAreaPrimitive.Scrollbar orientation="vertical" className={scrollbar}>
          <ScrollAreaPrimitive.Thumb className={thumb} />
        </ScrollAreaPrimitive.Scrollbar>
      ) : null}
      {horizontal ? (
        <ScrollAreaPrimitive.Scrollbar orientation="horizontal" className={scrollbar}>
          <ScrollAreaPrimitive.Thumb className={thumb} />
        </ScrollAreaPrimitive.Scrollbar>
      ) : null}
      {vertical && horizontal ? <ScrollAreaPrimitive.Corner /> : null}
    </ScrollAreaPrimitive.Root>
  )
})
