import * as React from "react"
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { IconChevronDown } from "./icons"
import { cx } from "../lib/cx"
import { ringColorClass, type RingProps } from "../lib/styles/ring"

export type AccordionProps<Value = string> = AccordionPrimitive.Root.Props<Value> & RingProps
export type AccordionItemProps = AccordionPrimitive.Item.Props
export type AccordionHeaderProps = AccordionPrimitive.Header.Props
export type AccordionTriggerProps = AccordionPrimitive.Trigger.Props
export type AccordionPanelProps = AccordionPrimitive.Panel.Props

function AccordionInner<Value = string>(
  { className, ringColor, ...props }: AccordionProps<Value>,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  return (
    <AccordionPrimitive.Root<Value>
      ref={ref}
      className={cx(["flex w-full flex-col", ringColorClass(ringColor)], className)}
      {...props}
    />
  )
}

export const Accordion = React.forwardRef(AccordionInner) as <Value = string>(
  props: AccordionProps<Value> & React.RefAttributes<HTMLDivElement>
) => React.ReactElement

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  function AccordionItem({ className, ...props }, ref) {
    return (
      <AccordionPrimitive.Item
        ref={ref}
        className={cx("border-b-[1.5px] border-elevated-10 last:border-b-0", className)}
        {...props}
      />
    )
  }
)

export const AccordionHeader = React.forwardRef<HTMLHeadingElement, AccordionHeaderProps>(
  function AccordionHeader({ className, ...props }, ref) {
    return (
      <AccordionPrimitive.Header
        ref={ref}
        className={cx("m-0 text-[17px] leading-[120%] font-medium text-primary", className)}
        {...props}
      />
    )
  }
)

export const AccordionTrigger = React.forwardRef<HTMLElement, AccordionTriggerProps>(
  function AccordionTrigger({ className, children, ...props }, ref) {
    return (
      <AccordionPrimitive.Trigger
        ref={ref}
        className={cx(
          "group flex w-full items-center justify-between gap-3 rounded-mid py-4 text-left text-[17px] text-primary transition-colors duration-200 data-[disabled]:pointer-events-none data-[disabled]:text-tertiary",
          className
        )}
        {...props}
      >
        {children}
        <IconChevronDown
          aria-hidden="true"
          className="size-[18px] shrink-0 stroke-[1.8px] text-secondary transition-transform duration-200 group-data-[panel-open]:rotate-180"
        />
      </AccordionPrimitive.Trigger>
    )
  }
)

export const AccordionPanel = React.forwardRef<HTMLDivElement, AccordionPanelProps>(
  function AccordionPanel({ className, children, ...props }, ref) {
    return (
      <AccordionPrimitive.Panel
        ref={ref}
        className={cx(
          "h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-200 ease-out data-[starting-style]:h-0 data-[ending-style]:h-0",
          className
        )}
        {...props}
      >
        <div className="sl-body pb-4">{children}</div>
      </AccordionPrimitive.Panel>
    )
  }
)
