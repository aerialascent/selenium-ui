import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { cx } from "../lib/cx"
import { glassSurface, overlaySurface, overlayTransition } from "../lib/styles/surface"

type PositionerProps = PopoverPrimitive.Positioner.Props

export type PopoverProps<Payload = unknown> = PopoverPrimitive.Root.Props<Payload>
export type PopoverTriggerProps<Payload = unknown> = PopoverPrimitive.Trigger.Props<Payload>
export interface PopoverContentProps extends PopoverPrimitive.Popup.Props {
  side?: PositionerProps["side"]
  align?: PositionerProps["align"]
  sideOffset?: PositionerProps["sideOffset"]
  alignOffset?: PositionerProps["alignOffset"]
  collisionPadding?: PositionerProps["collisionPadding"]
  anchor?: PositionerProps["anchor"]
  arrow?: boolean
}
export type PopoverTitleProps = PopoverPrimitive.Title.Props
export type PopoverDescriptionProps = PopoverPrimitive.Description.Props
export type PopoverCloseProps = PopoverPrimitive.Close.Props

export const Popover = PopoverPrimitive.Root

export const PopoverTrigger = PopoverPrimitive.Trigger

export const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(
  function PopoverContent(
    {
      side,
      align,
      sideOffset = 8,
      alignOffset,
      collisionPadding,
      anchor,
      arrow = false,
      className,
      children,
      ...props
    },
    ref
  ) {
    return (
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionPadding={collisionPadding}
          arrowPadding={34}
          anchor={anchor}
          className="z-50"
        >
          <PopoverPrimitive.Popup
            ref={ref}
            className={cx(
              [
                overlaySurface,
                glassSurface,
                overlayTransition,
                "flex w-max max-w-[min(20rem,var(--available-width))] origin-[var(--transform-origin)] flex-col gap-2 rounded-card p-4",
                // An outline paints above children and would cross the arrow's base; an inset shadow paints below it.
                arrow &&
                  "outline-none shadow-[inset_0_0_0_1.5px_var(--sl-elevated-10),4px_4px_10px_0_var(--sl-tooltip-shadow)]",
              ],
              className
            )}
            {...props}
          >
            {arrow ? (
              <PopoverPrimitive.Arrow className="flex data-[side=bottom]:top-[-8.5px] data-[side=top]:bottom-[-8.5px] data-[side=top]:rotate-180 data-[side=left]:right-[-13.5px] data-[side=left]:rotate-90 data-[side=right]:left-[-13.5px] data-[side=right]:-rotate-90">
                <svg
                  width="20"
                  height="10"
                  viewBox="0 0 20 10"
                  fill="none"
                  className="overflow-visible"
                >
                  <path d="M0 10 L8.6 1.4 Q10 0 11.4 1.4 L20 10 Z" className="fill-tooltip/60" />
                  <path
                    d="M0 10 L8.6 1.4 Q10 0 11.4 1.4 L20 10"
                    className="stroke-elevated-10 stroke-[1.5px]"
                  />
                </svg>
              </PopoverPrimitive.Arrow>
            ) : null}
            {children}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    )
  }
)

export const PopoverTitle = React.forwardRef<HTMLHeadingElement, PopoverTitleProps>(
  function PopoverTitle({ className, ...props }, ref) {
    return (
      <PopoverPrimitive.Title ref={ref} className={cx("sl-subheading", className)} {...props} />
    )
  }
)

export const PopoverDescription = React.forwardRef<HTMLParagraphElement, PopoverDescriptionProps>(
  function PopoverDescription({ className, ...props }, ref) {
    return (
      <PopoverPrimitive.Description ref={ref} className={cx("sl-body", className)} {...props} />
    )
  }
)

export const PopoverClose = PopoverPrimitive.Close
