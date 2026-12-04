import * as React from "react"
import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card"
import { cx } from "../lib/cx"
import { glassSurface, overlaySurface, overlayTransition } from "../lib/styles/surface"

type PositionerProps = PreviewCardPrimitive.Positioner.Props

export type HoverCardProps = PreviewCardPrimitive.Root.Props
export type HoverCardTriggerProps = PreviewCardPrimitive.Trigger.Props
export interface HoverCardContentProps extends PreviewCardPrimitive.Popup.Props {
  side?: PositionerProps["side"]
  align?: PositionerProps["align"]
  sideOffset?: PositionerProps["sideOffset"]
  alignOffset?: PositionerProps["alignOffset"]
  collisionPadding?: PositionerProps["collisionPadding"]
}

/** A preview shown when hovering or focusing a link. Not for interactive content: use `Popover` for that. */
export const HoverCard = PreviewCardPrimitive.Root

export const HoverCardTrigger = PreviewCardPrimitive.Trigger

export const HoverCardContent = React.forwardRef<HTMLDivElement, HoverCardContentProps>(
  function HoverCardContent(
    { side, align = "center", sideOffset = 8, alignOffset, collisionPadding, className, children, ...props },
    ref
  ) {
    return (
      <PreviewCardPrimitive.Portal>
        <PreviewCardPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionPadding={collisionPadding}
          className="z-50"
        >
          <PreviewCardPrimitive.Popup
            ref={ref}
            className={cx(
              [
                overlaySurface,
                glassSurface,
                overlayTransition,
                "flex w-72 max-w-[var(--available-width)] origin-[var(--transform-origin)] flex-col gap-2 rounded-card p-4",
              ],
              className
            )}
            {...props}
          >
            {children}
          </PreviewCardPrimitive.Popup>
        </PreviewCardPrimitive.Positioner>
      </PreviewCardPrimitive.Portal>
    )
  }
)
