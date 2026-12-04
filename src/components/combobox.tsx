import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { cn, cx } from "../lib/cx"
import { fieldAccessory, fieldBox, fieldControlReset, fieldInset, fieldInvalidWithin, fieldSizing } from "../lib/styles/field"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { selectGroupLabel, selectItem, selectItemIndicator, selectPopup } from "../lib/styles/select"
import { IconCheck, IconChevronDown, IconX } from "./icons"
import { Separator } from "./separator"

type PositionerProps = ComboboxPrimitive.Positioner.Props

/**
 * Pass `items` to filter. Render them with a function child of `ComboboxList`:
 * `<ComboboxList>{(item) => <ComboboxItem value={item}>…</ComboboxItem>}</ComboboxList>`.
 */
export const Combobox = ComboboxPrimitive.Root

export type ComboboxInputProps = Omit<ComboboxPrimitive.Input.Props, "className" | "size" | "width"> &
  RingProps & {
    className?: string
    small?: boolean
    width?: string
    showTrigger?: boolean
    showClear?: boolean
  }

const comboboxButton =
  "inline-flex flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-tertiary transition-colors duration-200 hover:text-primary [&_svg]:size-[var(--input-icon-size)] [&_svg]:[stroke-width:1.8px]"

export const ComboboxInput = React.forwardRef<HTMLInputElement, ComboboxInputProps>(function ComboboxInput(
  { className, small = false, width, ringColor, showTrigger = true, showClear = false, disabled, ...rest },
  ref
) {
  return (
    <ComboboxPrimitive.InputGroup
      className={cn(
        "sl-input-field group/field w-full gap-[9px]",
        fieldBox,
        fieldSizing,
        fieldInset,
        fieldInvalidWithin,
        ringColorClass(ringColor),
        className
      )}
      data-small={small || undefined}
      data-disabled={disabled || undefined}
      style={{ width }}
    >
      <ComboboxPrimitive.Input ref={ref} disabled={disabled} className={fieldControlReset} {...rest} />
      {showClear ? (
        <ComboboxPrimitive.Clear aria-label="Clear" className={comboboxButton}>
          <IconX />
        </ComboboxPrimitive.Clear>
      ) : null}
      {showTrigger ? (
        <ComboboxPrimitive.Trigger aria-label="Open" className={cx(comboboxButton, fieldAccessory)}>
          <IconChevronDown />
        </ComboboxPrimitive.Trigger>
      ) : null}
    </ComboboxPrimitive.InputGroup>
  )
})

export interface ComboboxContentProps extends ComboboxPrimitive.Popup.Props {
  side?: PositionerProps["side"]
  align?: PositionerProps["align"]
  sideOffset?: PositionerProps["sideOffset"]
  alignOffset?: PositionerProps["alignOffset"]
  anchor?: PositionerProps["anchor"]
  collisionPadding?: PositionerProps["collisionPadding"]
}

export const ComboboxContent = React.forwardRef<HTMLDivElement, ComboboxContentProps>(
  function ComboboxContent(
    { side, align, sideOffset = 6, alignOffset, anchor, collisionPadding, className, children, ...rest },
    ref
  ) {
    return (
      <ComboboxPrimitive.Portal>
        <ComboboxPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          anchor={anchor}
          collisionPadding={collisionPadding}
          className="z-50 outline-none"
        >
          <ComboboxPrimitive.Popup
            ref={ref}
            className={cx([selectPopup, "w-[var(--anchor-width)] max-w-[var(--available-width)]"], className)}
            {...rest}
          >
            {children}
          </ComboboxPrimitive.Popup>
        </ComboboxPrimitive.Positioner>
      </ComboboxPrimitive.Portal>
    )
  }
)

export type ComboboxListProps = ComboboxPrimitive.List.Props

export const ComboboxList = React.forwardRef<HTMLDivElement, ComboboxListProps>(function ComboboxList(
  { className, ...rest },
  ref
) {
  return (
    <ComboboxPrimitive.List
      ref={ref}
      className={cx("max-h-[min(var(--available-height),18rem)] overflow-y-auto outline-none data-[empty]:hidden", className)}
      {...rest}
    />
  )
})

export type ComboboxItemProps = ComboboxPrimitive.Item.Props

export const ComboboxItem = React.forwardRef<HTMLDivElement, ComboboxItemProps>(function ComboboxItem(
  { className, children, ...rest },
  ref
) {
  return (
    <ComboboxPrimitive.Item ref={ref} className={cx(selectItem, className)} {...rest}>
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <ComboboxPrimitive.ItemIndicator className={selectItemIndicator}>
        <IconCheck />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
})

export type ComboboxEmptyProps = ComboboxPrimitive.Empty.Props

export const ComboboxEmpty = React.forwardRef<HTMLDivElement, ComboboxEmptyProps>(function ComboboxEmpty(
  { className, ...rest },
  ref
) {
  return (
    <ComboboxPrimitive.Empty
      ref={ref}
      className={cx("px-[12px] py-[10px] text-[16px] text-tertiary empty:hidden", className)}
      {...rest}
    />
  )
})

export type ComboboxGroupProps = ComboboxPrimitive.Group.Props
export const ComboboxGroup = ComboboxPrimitive.Group
export const ComboboxCollection = ComboboxPrimitive.Collection

export type ComboboxLabelProps = ComboboxPrimitive.GroupLabel.Props

export const ComboboxLabel = React.forwardRef<HTMLDivElement, ComboboxLabelProps>(function ComboboxLabel(
  { className, ...rest },
  ref
) {
  return <ComboboxPrimitive.GroupLabel ref={ref} className={cx(selectGroupLabel, className)} {...rest} />
})

export type ComboboxSeparatorProps = React.ComponentPropsWithoutRef<typeof Separator>

export const ComboboxSeparator = React.forwardRef<HTMLDivElement, ComboboxSeparatorProps>(
  function ComboboxSeparator({ className, ...rest }, ref) {
    return <Separator ref={ref} className={cn("my-[4px]", className as string | undefined)} {...rest} />
  }
)
