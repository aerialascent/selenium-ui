import { forwardRef, type ForwardedRef, type ReactElement, type RefAttributes } from "react"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cx } from "../lib/cx"
import type { ThemeColor } from "../lib/colors"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { GroupColorContext } from "../lib/group-color"

export type RadioGroupProps<Value = string> = RadioGroupPrimitive.Props<Value> & {
  orientation?: "horizontal" | "vertical"
  color?: ThemeColor
} & RingProps

const radioGroup =
  "flex gap-[var(--sl-gap-3)] data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:items-center data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start"

function RadioGroupInner<Value = string>(
  { className, orientation = "vertical", color, ringColor, ...rest }: RadioGroupProps<Value>,
  ref: ForwardedRef<HTMLDivElement>
) {
  return (
    <GroupColorContext.Provider value={color}>
      <RadioGroupPrimitive<Value>
        ref={ref}
        aria-orientation={orientation}
        data-orientation={orientation}
        className={cx([radioGroup, ringColorClass(ringColor)], className)}
        {...rest}
      />
    </GroupColorContext.Provider>
  )
}

export const RadioGroup = forwardRef(RadioGroupInner) as <Value = string>(
  props: RadioGroupProps<Value> & RefAttributes<HTMLDivElement>
) => ReactElement
