import { createContext, forwardRef, useMemo, type ForwardedRef, type ReactElement, type RefAttributes } from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { cx } from "../lib/cx"
import type { ThemeColor } from "../lib/colors"
import { ringColorClass, type RingProps } from "../lib/styles/ring"

export type ToggleButtonGroupProps<Value extends string = string> =
  ToggleGroupPrimitive.Props<Value> & {
    color?: ThemeColor
  } & RingProps

export const ToggleButtonGroupContext = createContext<{ color: ThemeColor } | null>(null)

const groupStyles =
  "m-0 box-border inline-flex w-fit items-center gap-[3px] rounded-full bg-elevated-7 p-[3px] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:rounded-[20px]"

function ToggleButtonGroupInner<Value extends string = string>(
  { color = "default", ringColor, className, ...rest }: ToggleButtonGroupProps<Value>,
  ref: ForwardedRef<HTMLDivElement>
) {
  const context = useMemo(() => ({ color }), [color])

  return (
    <ToggleButtonGroupContext.Provider value={context}>
      <ToggleGroupPrimitive<Value> ref={ref} className={cx([groupStyles, ringColorClass(ringColor)], className)} {...rest} />
    </ToggleButtonGroupContext.Provider>
  )
}

export const ToggleButtonGroup = forwardRef(ToggleButtonGroupInner) as <Value extends string = string>(
  props: ToggleButtonGroupProps<Value> & RefAttributes<HTMLDivElement>
) => ReactElement
