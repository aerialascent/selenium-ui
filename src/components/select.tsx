import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn, cx } from "../lib/cx"
import { fieldAccessory, fieldBox } from "../lib/styles/field"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import {
  selectGroupLabel,
  selectItem,
  selectItemIndicator,
  selectPopup,
  selectTrigger,
} from "../lib/styles/select"
import { IconCheck, IconChevronDown } from "./icons"
import { Separator } from "./separator"

type PositionerProps = SelectPrimitive.Positioner.Props

export type SelectProps<Value = string> = SelectPrimitive.Root.Props<Value>
export type SelectTriggerProps = SelectPrimitive.Trigger.Props & RingProps
export type SelectValueProps = SelectPrimitive.Value.Props
export interface SelectContentProps extends SelectPrimitive.Popup.Props {
  side?: PositionerProps["side"]
  align?: PositionerProps["align"]
  sideOffset?: PositionerProps["sideOffset"]
  alignOffset?: PositionerProps["alignOffset"]
  collisionPadding?: PositionerProps["collisionPadding"]
}
export type SelectItemProps = SelectPrimitive.Item.Props
export type SelectGroupProps = SelectPrimitive.Group.Props
export type SelectLabelProps = SelectPrimitive.GroupLabel.Props
export type SelectSeparatorProps = React.ComponentPropsWithoutRef<typeof Separator>

/**
 * Pass `items` (`{ value, label }[]`) to render the selected item's label inside `SelectValue`;
 * without it the raw value is shown.
 */
export const Select = SelectPrimitive.Root

export const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  function SelectTrigger({ ringColor, className, children, ...rest }, ref) {
    return (
      <SelectPrimitive.Trigger
        ref={ref}
        className={cx([selectTrigger, fieldBox, ringColorClass(ringColor)], className)}
        {...rest}
      >
        {children}
        <SelectPrimitive.Icon className={fieldAccessory}>
          <IconChevronDown />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
    )
  }
)

export const SelectValue = React.forwardRef<HTMLSpanElement, SelectValueProps>(function SelectValue(
  { className, ...rest },
  ref
) {
  return (
    <SelectPrimitive.Value
      ref={ref}
      className={cx("min-w-0 flex-1 truncate text-left data-[placeholder]:text-tertiary", className)}
      {...rest}
    />
  )
})

export const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(function SelectContent(
  { side, align, sideOffset = 6, alignOffset, collisionPadding, className, children, ...rest },
  ref
) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        alignItemWithTrigger={false}
        className="z-50 outline-none"
      >
        <SelectPrimitive.Popup ref={ref} className={cx(selectPopup, className)} {...rest}>
          <SelectPrimitive.List className="max-h-[var(--available-height)] overflow-y-auto outline-none">
            {children}
          </SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
})

export const SelectItem = React.forwardRef<HTMLElement, SelectItemProps>(function SelectItem(
  { className, children, ...rest },
  ref
) {
  return (
    <SelectPrimitive.Item ref={ref} className={cx(selectItem, className)} {...rest}>
      <SelectPrimitive.ItemText className="min-w-0 flex-1 truncate">{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className={selectItemIndicator}>
        <IconCheck />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
})

export const SelectGroup = SelectPrimitive.Group

export const SelectLabel = React.forwardRef<HTMLDivElement, SelectLabelProps>(function SelectLabel(
  { className, ...rest },
  ref
) {
  return <SelectPrimitive.GroupLabel ref={ref} className={cx(selectGroupLabel, className)} {...rest} />
})

export const SelectSeparator = React.forwardRef<HTMLDivElement, SelectSeparatorProps>(
  function SelectSeparator({ className, ...rest }, ref) {
    return <Separator ref={ref} className={cn("my-[4px]", className as string | undefined)} {...rest} />
  }
)
