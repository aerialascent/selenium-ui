import * as React from "react"
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"
import { cn, cx } from "../lib/cx"
import { fieldBox, fieldControlReset, fieldInvalid, fieldSizing } from "../lib/styles/field"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { IconMinus, IconPlus } from "./icons"

export type NumberFieldProps = Omit<NumberFieldPrimitive.Root.Props, "children" | "style"> & {
  style?: React.CSSProperties
  "aria-label"?: string
  small?: boolean
  width?: string
  decrementLabel?: string
  incrementLabel?: string
  placeholder?: string
} & RingProps

const stepButton =
  "inline-flex flex-none select-none items-center justify-center self-stretch border-0 border-solid border-elevated-10 bg-transparent p-0 text-primary transition-[background-color,color,opacity] duration-200 hover:bg-elevated-10 active:bg-elevated-15 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:[stroke-width:1.8px]"

const stepButtonSize = "w-[46px] [&_svg]:size-[16px]"
const stepButtonSizeSmall = "w-[38px] [&_svg]:size-[14px]"

export const NumberField = React.forwardRef<HTMLDivElement, NumberFieldProps>(function NumberField(
  {
    small = false,
    ringColor,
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
  const decrementClassName = cn(stepButtonClassName, "border-r-[1.5px]")
  const incrementClassName = cn(stepButtonClassName, "border-l-[1.5px]")

  return (
    <NumberFieldPrimitive.Root
      ref={ref}
      disabled={disabled}
      data-small={small || undefined}
      className={cx(["group/number inline-flex max-w-full", ringColorClass(ringColor)], className)}
      style={{ width, ...style }}
      {...rest}
    >
      <NumberFieldPrimitive.Group
        className={cn("sl-input-field group/field w-full gap-0 overflow-hidden p-0", fieldBox, fieldSizing, fieldInvalid)}
        data-small={small || undefined}
        data-disabled={disabled || undefined}
      >
        <NumberFieldPrimitive.Decrement aria-label={decrementLabel} className={decrementClassName}>
          <IconMinus />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          aria-label={ariaLabel}
          placeholder={placeholder}
          className={cn(fieldControlReset, "min-w-[3ch] px-[8px] text-center leading-[122%] tabular-nums")}
        />
        <NumberFieldPrimitive.Increment aria-label={incrementLabel} className={incrementClassName}>
          <IconPlus />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  )
})
