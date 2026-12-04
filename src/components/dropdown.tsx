import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn, cx } from "../lib/cx"
import { fieldAccessory, fieldBox } from "../lib/styles/field"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { selectItem, selectPopup, selectTrigger } from "../lib/styles/select"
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
  } & RingProps &
  DropdownContentProps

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
    ringColor,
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
        className={cn(selectTrigger, fieldBox, ringColorClass(ringColor), className)}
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
          <SelectPrimitive.Popup className={selectPopup}>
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
    <SelectPrimitive.Item ref={ref} className={cx(selectItem, className)} {...rest}>
      <SelectPrimitive.ItemText className="min-w-0 flex-1 truncate">{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="inline-flex flex-none items-center justify-center [&_svg]:size-[16px] [&_svg]:[stroke-width:1.8px]">
        <IconCheck />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
})
