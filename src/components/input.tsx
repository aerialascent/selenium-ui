import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "../lib/cx"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { fieldAccessory, fieldControlReset, fieldLabel } from "../lib/styles/field"

type NativeInputProps = Omit<InputPrimitive.Props, "aria-label" | "className" | "size" | "width" | "render">

export type InputProps = NativeInputProps & {
  "aria-label": string
  className?: string
  small?: boolean
  width?: string
  leading?: React.ReactNode
  trailing?: React.ReactNode
} & RingProps

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { small = false, ringColor, width, leading, trailing, className, "aria-label": ariaLabel, disabled, ...rest },
  ref
) {
  return (
    <label
      className={cn(fieldLabel, ringColorClass(ringColor), className)}
      data-small={small || undefined}
      data-disabled={disabled || undefined}
      style={{ width }}
    >
      {leading ? (
        <span className={cn(fieldAccessory, "mr-[9px]")} aria-hidden="true">
          {leading}
        </span>
      ) : null}
      <InputPrimitive
        ref={ref}
        aria-label={ariaLabel}
        disabled={disabled}
        className={fieldControlReset}
        {...rest}
      />
      {trailing ? (
        <span className={cn(fieldAccessory, "ml-[9px]")} aria-hidden="true">
          {trailing}
        </span>
      ) : null}
    </label>
  )
})
