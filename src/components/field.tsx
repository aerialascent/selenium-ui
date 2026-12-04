import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import { cx } from "../lib/cx"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { fieldBox, fieldControlText, fieldInset, fieldInvalid, fieldSizing } from "../lib/styles/field"

export type FieldProps = FieldPrimitive.Root.Props

export const Field = React.forwardRef<HTMLDivElement, FieldProps>(function Field(
  { className, ...rest },
  ref
) {
  return (
    <FieldPrimitive.Root
      ref={ref}
      className={cx("flex w-full flex-col items-start gap-[6px]", className)}
      {...rest}
    />
  )
})

export type FieldLabelProps = FieldPrimitive.Label.Props

export const FieldLabel = React.forwardRef<HTMLLabelElement, FieldLabelProps>(function FieldLabel(
  { className, ...rest },
  ref
) {
  return (
    <FieldPrimitive.Label
      ref={ref}
      className={cx("text-[14px] font-medium leading-[122%] text-primary data-[disabled]:opacity-50", className)}
      {...rest}
    />
  )
})

export type FieldDescriptionProps = FieldPrimitive.Description.Props

export const FieldDescription = React.forwardRef<HTMLParagraphElement, FieldDescriptionProps>(
  function FieldDescription({ className, ...rest }, ref) {
    return (
      <FieldPrimitive.Description
        ref={ref}
        className={cx("text-[14px] leading-[122%] text-secondary", className)}
        {...rest}
      />
    )
  }
)

export type FieldErrorProps = FieldPrimitive.Error.Props

export const FieldError = React.forwardRef<HTMLDivElement, FieldErrorProps>(function FieldError(
  { className, ...rest },
  ref
) {
  return (
    <FieldPrimitive.Error
      ref={ref}
      className={cx("text-[14px] leading-[122%] text-danger", className)}
      {...rest}
    />
  )
})

export type FieldControlProps = FieldPrimitive.Control.Props & { small?: boolean } & RingProps

export const FieldControl = React.forwardRef<HTMLInputElement, FieldControlProps>(function FieldControl(
  { className, small = false, ringColor, ...rest },
  ref
) {
  return (
    <FieldPrimitive.Control
      ref={ref}
      data-small={small || undefined}
      className={cx(["w-full", fieldBox, fieldSizing, fieldInset, fieldControlText, fieldInvalid, ringColorClass(ringColor)], className)}
      {...rest}
    />
  )
})
