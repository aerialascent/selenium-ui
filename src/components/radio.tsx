import { forwardRef, useContext, type ForwardedRef, type ReactElement, type ReactNode, type RefAttributes } from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { cn, cx } from "../lib/cx"
import { checkedControlColors, type ThemeColor } from "../lib/colors"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { GroupColorContext } from "../lib/group-color"
import { selectionContent, selectionControl, selectionLabel } from "../lib/styles/selection"

export type RadioProps<Value = string> = Omit<
  RadioPrimitive.Root.Props<Value>,
  "className" | "children"
> & {
  className?: string
  controlClassName?: RadioPrimitive.Root.Props<Value>["className"]
  children?: ReactNode
  color?: ThemeColor
} & RingProps

const radioIndicator =
  "size-[10px] rounded-full bg-current opacity-0 transition-opacity duration-200 data-[checked]:opacity-100"

function RadioInner<Value = string>(
  { className, controlClassName, color, ringColor, children, ...rest }: RadioProps<Value>,
  ref: ForwardedRef<HTMLSpanElement>
) {
  const groupColor = useContext(GroupColorContext)

  return (
    <label className={cn(selectionLabel, ringColorClass(ringColor), className)}>
      <RadioPrimitive.Root<Value>
        ref={ref}
        className={cx(
          [selectionControl, checkedControlColors[color ?? groupColor ?? "primary"]],
          controlClassName
        )}
        {...rest}
      >
        <RadioPrimitive.Indicator keepMounted className={radioIndicator} />
      </RadioPrimitive.Root>
      {children ? <span className={selectionContent}>{children}</span> : null}
    </label>
  )
}

export const Radio = forwardRef(RadioInner) as <Value = string>(
  props: RadioProps<Value> & RefAttributes<HTMLSpanElement>
) => ReactElement
