import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "../lib/cx"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { fieldControlReset, fieldLabel } from "../lib/styles/field"

type NativeTextareaProps = Omit<React.ComponentPropsWithoutRef<"textarea">, "className">

export type TextareaProps = NativeTextareaProps & {
  className?: string
  small?: boolean
  width?: string
  autosize?: boolean
} & RingProps

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { small = false, ringColor, width, autosize = false, className, disabled, rows = 3, value, defaultValue, ...rest },
  ref
) {
  return (
    <label
      className={cn(fieldLabel, ringColorClass(ringColor), className)}
      data-small={small || undefined}
      data-disabled={disabled || undefined}
      style={{ width }}
    >
      <InputPrimitive
        ref={ref as React.Ref<HTMLElement>}
        value={value}
        defaultValue={defaultValue}
        disabled={disabled}
        render={<textarea rows={rows} {...rest} />}
        className={cn(fieldControlReset, "block", autosize ? "resize-none [field-sizing:content]" : "resize-y")}
      />
    </label>
  )
})
