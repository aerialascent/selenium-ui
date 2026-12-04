import * as React from "react"
import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field"
import { cn, cx } from "../lib/cx"
import { fieldInvalid } from "../lib/styles/field"
import { focusRing, ringColorClass, type RingProps } from "../lib/styles/ring"

export type InputOTPProps = OTPFieldPrimitive.Root.Props & RingProps
export type InputOTPGroupProps = React.ComponentPropsWithoutRef<"div">
export type InputOTPSlotProps = OTPFieldPrimitive.Input.Props
export type InputOTPSeparatorProps = React.ComponentPropsWithoutRef<"span">

/** One-time-code entry: `<InputOTP length={6}>` holding one `InputOTPSlot` per character. */
export const InputOTP = React.forwardRef<HTMLDivElement, InputOTPProps>(function InputOTP(
  { className, ringColor, ...props },
  ref
) {
  return (
    <OTPFieldPrimitive.Root
      ref={ref}
      className={cx(["inline-flex items-center gap-[10px]", ringColorClass(ringColor)], className)}
      {...props}
    />
  )
})

export const InputOTPGroup = React.forwardRef<HTMLDivElement, InputOTPGroupProps>(
  function InputOTPGroup({ className, ...props }, ref) {
    return <div ref={ref} className={cn("flex items-center gap-[6px]", className)} {...props} />
  }
)

export const InputOTPSlot = React.forwardRef<HTMLInputElement, InputOTPSlotProps>(
  function InputOTPSlot({ className, ...props }, ref) {
    return (
      <OTPFieldPrimitive.Input
        ref={ref}
        className={cx(
          [
            "size-[48px] rounded-[12px] bg-elevated-7 p-0 text-center text-[20px] font-medium leading-none text-primary caret-transparent [font-family:inherit] transition-[background-color,box-shadow] duration-200 hover:bg-elevated-10 focus:bg-elevated-10 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
            focusRing,
            fieldInvalid,
          ],
          className
        )}
        {...props}
      />
    )
  }
)

export const InputOTPSeparator = React.forwardRef<HTMLSpanElement, InputOTPSeparatorProps>(
  function InputOTPSeparator({ className, ...props }, ref) {
    return (
      <span
        ref={ref}
        role="separator"
        className={cn("h-[2px] w-[10px] rounded-full bg-elevated-25", className)}
        {...props}
      />
    )
  }
)
