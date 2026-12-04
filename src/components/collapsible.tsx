import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { cx } from "../lib/cx"

export type CollapsibleProps = CollapsiblePrimitive.Root.Props
export type CollapsibleTriggerProps = CollapsiblePrimitive.Trigger.Props
export type CollapsiblePanelProps = CollapsiblePrimitive.Panel.Props

export const Collapsible = CollapsiblePrimitive.Root

export const CollapsibleTrigger = CollapsiblePrimitive.Trigger

export const CollapsiblePanel = React.forwardRef<HTMLDivElement, CollapsiblePanelProps>(
  function CollapsiblePanel({ className, ...rest }, ref) {
    return (
      <CollapsiblePrimitive.Panel
        ref={ref}
        className={cx(
          "h-[var(--collapsible-panel-height)] overflow-hidden transition-[height] duration-200 ease-out data-[starting-style]:h-0 data-[ending-style]:h-0",
          className
        )}
        {...rest}
      />
    )
  }
)
