import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn, cx } from "../lib/cx"
import { fieldAccessory, fieldBox } from "../lib/styles/field"
import { overlayTransition } from "../lib/styles/surface"
import { IconCheck, IconChevronDown } from "./icons"

export type DropdownOption = {
  value: string
  label: string
  disabled?: boolean
}

type DropdownContentProps =
  | {
      options: readonly DropdownOption[]
      placeholder?: string
      children?: never
    }
  | {
      options?: never
      placeholder?: string
      children: React.ReactNode
    }
  | {
      options?: never
      placeholder: string
      children?: never
    }

export type DropdownProps = Omit<
  SelectPrimitive.Trigger.Props,
  "aria-label" | "children" | "className" | "defaultValue" | "style" | "value"
> &
  Pick<
    SelectPrimitive.Root.Props<string>,
    "name" | "required" | "readOnly" | "open" | "defaultOpen" | "onOpenChange" | "form"
  > & {
    "aria-label": string
    className?: string
    style?: React.CSSProperties
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    width?: string
  } & DropdownContentProps

const dropdownTrigger =
  "sl-dropdown group/field relative w-fit max-w-full min-h-[40px] cursor-pointer select-none gap-[9px] px-[16px] text-[16px] font-medium leading-[122%] [--input-icon-size:18px] [font-family:inherit] data-[popup-open]:bg-elevated-10 data-[placeholder]:text-tertiary"

const dropdownPopup = cn(
  "min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-mid bg-surface p-[4px] text-primary shadow-tooltip",
  overlayTransition
)

const dropdownItem =
  "flex min-h-[38px] cursor-pointer select-none items-center justify-between gap-[12px] rounded-[8px] px-[12px] text-[16px] leading-[122%] outline-none data-[highlighted]:bg-elevated-10 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"

type DropdownItemEntry = { value: string; label: React.ReactNode }

function collectItems(
  options: readonly DropdownOption[] | undefined,
  children: React.ReactNode
): DropdownItemEntry[] {
  if (options) return options.map(({ value, label }) => ({ value, label }))
  return React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<DropdownItemProps>(child) && child.type === DropdownItem
      ? [{ value: child.props.value, label: child.props.children }]
      : []
  )
}

export const Dropdown = React.forwardRef<HTMLButtonElement, DropdownProps>(function Dropdown(
  {
    value,
    defaultValue,
    onValueChange,
    name,
    required,
    readOnly,
    open,
    defaultOpen,
    onOpenChange,
    form,
    width,
    options,
    placeholder,
    children,
    className,
    style,
    disabled,
    ...rest
  },
  ref
) {
  const items = React.useMemo(() => collectItems(options, children), [options, children])

  return (
    <SelectPrimitive.Root<string>
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => {
        if (next !== null) onValueChange?.(next)
      }}
      name={name}
      required={required}
      readOnly={readOnly}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      form={form}
      disabled={disabled}
      items={items}
    >
      <SelectPrimitive.Trigger
        ref={ref}
        className={cn(dropdownTrigger, fieldBox, className)}
        style={{ width, ...style }}
        {...rest}
      >
        <SelectPrimitive.Value
          placeholder={placeholder}
          className="min-w-0 flex-1 truncate text-left data-[placeholder]:text-tertiary"
        />
        <SelectPrimitive.Icon className={fieldAccessory}>
          <IconChevronDown />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner sideOffset={6} alignItemWithTrigger={false} className="z-50 outline-none">
          <SelectPrimitive.Popup className={dropdownPopup}>
            <SelectPrimitive.List className="max-h-[var(--available-height)] overflow-y-auto outline-none">
              {options?.length
                ? options.map((option) => (
                    <DropdownItem key={option.value} value={option.value} disabled={option.disabled}>
                      {option.label}
                    </DropdownItem>
                  ))
                : children}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
})

export type DropdownItemProps = Omit<SelectPrimitive.Item.Props, "value"> & {
  value: string
}

export const DropdownItem = React.forwardRef<HTMLElement, DropdownItemProps>(function DropdownItem(
  { className, children, ...rest },
  ref
) {
  return (
    <SelectPrimitive.Item ref={ref} className={cx(dropdownItem, className)} {...rest}>
      <SelectPrimitive.ItemText className="min-w-0 flex-1 truncate">{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="inline-flex flex-none items-center justify-center [&_svg]:size-[16px] [&_svg]:[stroke-width:1.8px]">
        <IconCheck />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
})
