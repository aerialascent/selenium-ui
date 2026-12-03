import * as React from "react"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { cn, cx } from "../lib/cx"
import { fieldBox, fieldControlReset, fieldInvalid, fieldSizing } from "../lib/styles/field"
import { IconMinus, IconPlus } from "./icons"

export type NumberFieldProps = Omit<NumberFieldPrimitive.Root.Props, "children" | "style"> & {
  style?: React.CSSProperties
  "aria-label"?: string
  small?: boolean
  width?: string
  decrementLabel?: string
  incrementLabel?: string
  placeholder?: string
}

const stepButton =
  "inline-flex flex-none select-none items-center justify-center rounded-full bg-elevated-15 p-0 text-primary transition-[background-color,scale,opacity,color] duration-200 will-change-[scale] hover:bg-elevated-20 active:scale-[0.97] active:bg-elevated-25 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:[stroke-width:1.8px]"

const stepButtonSize = "size-[38px] [&_svg]:size-[16px]"
const stepButtonSizeSmall = "size-[30px] [&_svg]:size-[14px]"

export const NumberField = React.forwardRef<HTMLDivElement, NumberFieldProps>(function NumberField(
  {
    small = false,
    width,
    className,
    style,
    disabled,
    decrementLabel = "Decrease",
    incrementLabel = "Increase",
    placeholder,
    "aria-label": ariaLabel,
    ...rest
  },
  ref
) {
  const stepButtonClassName = cn(stepButton, small ? stepButtonSizeSmall : stepButtonSize)

  return (
    <NumberFieldPrimitive.Root
      ref={ref}
      disabled={disabled}
      data-small={small || undefined}
      className={cx("group/number inline-flex max-w-full", className)}
      style={{ width, ...style }}
      {...rest}
    >
      <NumberFieldPrimitive.Group
        className={cn("sl-input-field group/field w-full gap-[4px] p-[4px]", fieldBox, fieldSizing, fieldInvalid)}
        data-small={small || undefined}
        data-disabled={disabled || undefined}
      >
        <NumberFieldPrimitive.Decrement aria-label={decrementLabel} className={stepButtonClassName}>
          <IconMinus />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          placeholder={placeholder}
          className={cn(fieldControlReset, "min-w-[3ch] text-center leading-[122%] tabular-nums")}
        />
        <NumberFieldPrimitive.Increment aria-label={incrementLabel} className={stepButtonClassName}>
          <IconPlus />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
})
