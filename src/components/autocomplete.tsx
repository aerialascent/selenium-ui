import * as React from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"
import { cn, cx } from "../lib/cx"
import { fieldAccessory, fieldBox, fieldControlReset, fieldInset, fieldInvalidWithin, fieldSizing } from "../lib/styles/field"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { selectGroupLabel, selectItem, selectPopup } from "../lib/styles/select"
import { IconChevronDown, IconX } from "./icons"
import { Separator } from "./separator"

type PositionerProps = AutocompletePrimitive.Positioner.Props

/**
 * A text input that suggests values as you type. The input keeps whatever is typed, unlike `Combobox`,
 * which selects one of a fixed set of options. Pass `items` to filter, and render them with a function
 * child of `AutocompleteList`.
 */
export const Autocomplete = AutocompletePrimitive.Root

export type AutocompleteInputProps = Omit<AutocompletePrimitive.Input.Props, "className" | "size" | "width"> &
  RingProps & {
    className?: string
    small?: boolean
    width?: string
    showTrigger?: boolean
    showClear?: boolean
  }

const autocompleteButton =
  "inline-flex flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-tertiary transition-colors duration-200 hover:text-primary [&_svg]:size-[var(--input-icon-size)] [&_svg]:[stroke-width:1.8px]"

export const AutocompleteInput = React.forwardRef<HTMLInputElement, AutocompleteInputProps>(
  function AutocompleteInput(
    { className, small = false, width, ringColor, showTrigger = false, showClear = false, disabled, ...rest },
    ref
  ) {
    return (
      <AutocompletePrimitive.InputGroup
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
        <AutocompletePrimitive.Input ref={ref} disabled={disabled} className={fieldControlReset} {...rest} />
        {showClear ? (
          <AutocompletePrimitive.Clear aria-label="Clear" className={autocompleteButton}>
            <IconX />
          </AutocompletePrimitive.Clear>
        ) : null}
        {showTrigger ? (
          <AutocompletePrimitive.Trigger aria-label="Open" className={cx(autocompleteButton, fieldAccessory)}>
            <IconChevronDown />
          </AutocompletePrimitive.Trigger>
        ) : null}
      </AutocompletePrimitive.InputGroup>
    )
  }
)

export interface AutocompleteContentProps extends AutocompletePrimitive.Popup.Props {
  side?: PositionerProps["side"]
  align?: PositionerProps["align"]
  sideOffset?: PositionerProps["sideOffset"]
  alignOffset?: PositionerProps["alignOffset"]
  anchor?: PositionerProps["anchor"]
  collisionPadding?: PositionerProps["collisionPadding"]
}

export const AutocompleteContent = React.forwardRef<HTMLDivElement, AutocompleteContentProps>(
  function AutocompleteContent(
    { side, align, sideOffset = 6, alignOffset, anchor, collisionPadding, className, children, ...rest },
    ref
  ) {
    return (
      <AutocompletePrimitive.Portal>
        <AutocompletePrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          anchor={anchor}
          collisionPadding={collisionPadding}
          className="z-50 outline-none"
        >
          <AutocompletePrimitive.Popup
            ref={ref}
            className={cx(
              [selectPopup, "w-[var(--anchor-width)] max-w-[var(--available-width)]"],
              className
            )}
            {...rest}
          >
            {children}
          </AutocompletePrimitive.Popup>
        </AutocompletePrimitive.Positioner>
      </AutocompletePrimitive.Portal>
    )
  }
)

export type AutocompleteListProps = AutocompletePrimitive.List.Props

export const AutocompleteList = React.forwardRef<HTMLDivElement, AutocompleteListProps>(
  function AutocompleteList({ className, ...rest }, ref) {
    return (
      <AutocompletePrimitive.List
        ref={ref}
        className={cx("max-h-[min(var(--available-height),18rem)] overflow-y-auto outline-none data-[empty]:hidden", className)}
        {...rest}
      />
    )
  }
)

export type AutocompleteItemProps = AutocompletePrimitive.Item.Props

export const AutocompleteItem = React.forwardRef<HTMLDivElement, AutocompleteItemProps>(
  function AutocompleteItem({ className, children, ...rest }, ref) {
    return (
      <AutocompletePrimitive.Item ref={ref} className={cx(selectItem, className)} {...rest}>
        <span className="min-w-0 flex-1 truncate">{children}</span>
      </AutocompletePrimitive.Item>
    )
  }
)

export type AutocompleteEmptyProps = AutocompletePrimitive.Empty.Props

export const AutocompleteEmpty = React.forwardRef<HTMLDivElement, AutocompleteEmptyProps>(
  function AutocompleteEmpty({ className, ...rest }, ref) {
    return (
      <AutocompletePrimitive.Empty
        ref={ref}
        className={cx("px-[12px] py-[10px] text-[16px] text-tertiary empty:hidden", className)}
        {...rest}
      />
    )
  }
)

export type AutocompleteGroupProps = AutocompletePrimitive.Group.Props
export const AutocompleteGroup = AutocompletePrimitive.Group
export const AutocompleteCollection = AutocompletePrimitive.Collection

export type AutocompleteLabelProps = AutocompletePrimitive.GroupLabel.Props

export const AutocompleteLabel = React.forwardRef<HTMLDivElement, AutocompleteLabelProps>(
  function AutocompleteLabel({ className, ...rest }, ref) {
    return <AutocompletePrimitive.GroupLabel ref={ref} className={cx(selectGroupLabel, className)} {...rest} />
  }
)

export type AutocompleteSeparatorProps = React.ComponentPropsWithoutRef<typeof Separator>

export const AutocompleteSeparator = React.forwardRef<HTMLDivElement, AutocompleteSeparatorProps>(
  function AutocompleteSeparator({ className, ...rest }, ref) {
    return <Separator ref={ref} className={cn("my-[4px]", className as string | undefined)} {...rest} />
  }
)
