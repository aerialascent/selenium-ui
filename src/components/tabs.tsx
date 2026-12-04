import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cx } from "../lib/cx"
import { ringColorClass, type RingProps } from "../lib/styles/ring"

export type TabsProps = TabsPrimitive.Root.Props & RingProps
export type TabsListProps = TabsPrimitive.List.Props
export type TabsTabProps = TabsPrimitive.Tab.Props
export type TabsPanelProps = TabsPrimitive.Panel.Props

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { className, ringColor, ...props },
  ref
) {
  return (
    <TabsPrimitive.Root
      ref={ref}
      className={cx(["flex flex-col data-[orientation=vertical]:flex-row", ringColorClass(ringColor)], className)}
      {...props}
    />
  )
})

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { className, children, ...props },
  ref
) {
  return (
    <TabsPrimitive.List
      ref={ref}
      className={cx(
        "relative z-0 flex w-fit items-center gap-0 rounded-full bg-elevated-7 p-[3px] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:rounded-[20px] data-[orientation=vertical]:self-start",
        className
      )}
      {...props}
    >
      {children}
      <TabsPrimitive.Indicator className="absolute top-[var(--active-tab-top)] left-[var(--active-tab-left)] -z-10 h-[var(--active-tab-height)] w-[var(--active-tab-width)] rounded-full bg-sl-blue transition-[top,left,width,height] duration-200 ease-out" />
    </TabsPrimitive.List>
  )
})

export const TabsTab = React.forwardRef<HTMLElement, TabsTabProps>(function TabsTab(
  { className, ...props },
  ref
) {
  return (
    <TabsPrimitive.Tab
      ref={ref}
      className={cx(
        "relative inline-flex h-8 items-center justify-center rounded-full px-4 text-[16px] whitespace-nowrap text-secondary transition-colors duration-200 select-none data-[active]:text-sl-white data-[disabled]:pointer-events-none data-[disabled]:text-tertiary hover:[&:not([data-active]):not([data-disabled])]:text-primary data-[orientation=vertical]:justify-start",
        className
      )}
      {...props}
    />
  )
})

export const TabsPanel = React.forwardRef<HTMLDivElement, TabsPanelProps>(function TabsPanel(
  { className, ...props },
  ref
) {
  return (
    <TabsPrimitive.Panel
      ref={ref}
      className={cx(
        "pt-4 text-primary data-[orientation=vertical]:pt-0 data-[orientation=vertical]:pl-4",
        className
      )}
      {...props}
    />
  )
})
