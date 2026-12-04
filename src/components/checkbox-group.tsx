import { forwardRef } from "react"
import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"
import { cx } from "../lib/cx"
import type { ThemeColor } from "../lib/colors"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { GroupColorContext } from "../lib/group-color"

export type CheckboxGroupProps = CheckboxGroupPrimitive.Props & {
  color?: ThemeColor
} & RingProps

export const CheckboxGroup = forwardRef<HTMLDivElement, CheckboxGroupProps>(function CheckboxGroup(
  { className, color, ringColor, ...rest },
  ref
) {
  return (
    <GroupColorContext.Provider value={color}>
      <CheckboxGroupPrimitive
        ref={ref}
        className={cx(["flex flex-col items-start gap-[var(--sl-gap-3)]", ringColorClass(ringColor)], className)}
        {...rest}
      />
    </GroupColorContext.Provider>
  )
})
