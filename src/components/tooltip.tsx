import * as React from "react"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { glassSurface, overlaySurface } from "../lib/styles/surface"
import { cn } from "../lib/cx"

export type TooltipProps = {
  anchor: React.ReactNode
  content: React.ReactNode
  id?: string
}

const triggerClasses = "relative flex h-fit w-fit gap-[var(--sl-gap-1)]"
const popupClasses = cn(
  overlaySurface,
  glassSurface,
  "origin-top-left whitespace-pre rounded-[12px] rounded-tl-[4px] px-[12px] py-[10px] text-[14px] leading-[120%] text-pretty transition-[scale,opacity] duration-150 data-[starting-style]:scale-[0.8] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.8] data-[ending-style]:opacity-0"
)

export const TooltipProvider = TooltipPrimitive.Provider

export function Tooltip({ anchor, content, id }: TooltipProps) {
  return (
    <TooltipPrimitive.Root trackCursorAxis="both">
      <TooltipPrimitive.Trigger delay={0} closeOnClick={false} render={<div />} className={triggerClasses}>
        {anchor}
      </TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Positioner side="bottom" align="start" sideOffset={12} className="pointer-events-none">
          <TooltipPrimitive.Popup id={id} className={popupClasses}>
            {content}
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  )
}
