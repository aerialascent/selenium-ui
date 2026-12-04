import { forwardRef, useContext, type ReactNode } from "react"
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn, cx } from "../lib/cx"
import { checkedControlColors, type ThemeColor } from "../lib/colors"
import { selectionContent, selectionControl, selectionLabel } from "../lib/styles/selection"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { GroupColorContext } from "../lib/group-color"
import { IconCheck } from "./icons"

type CheckboxLabelProps =
  | { children: ReactNode; "aria-label"?: string; "aria-labelledby"?: string }
  | { children?: never; "aria-label": string; "aria-labelledby"?: string }
  | { children?: never; "aria-label"?: string; "aria-labelledby": string }

export type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "className" | "children" | "render"> & {
  className?: string
  controlClassName?: CheckboxPrimitive.Root.Props["className"]
  color?: ThemeColor
} & RingProps &
  CheckboxLabelProps

const checkboxControl =
  "sl-checkbox-control shadow-[0_0_0_1.5px_var(--sl-elevated-5)_inset]"

const checkboxIndicator =
  "flex opacity-0 data-[checked]:opacity-100 [&_svg]:size-[21px] [&_svg]:stroke-2"

export const Checkbox = forwardRef<HTMLElement, CheckboxProps>(function Checkbox(
  { className, controlClassName, color, ringColor, children, ...rest },
  ref
) {
  const groupColor = useContext(GroupColorContext)

  return (
    <label className={cn("sl-checkbox", selectionLabel, ringColorClass(ringColor), className)}>
      <CheckboxPrimitive.Root
        ref={ref}
        className={cx(
          [selectionControl, checkboxControl, checkedControlColors[color ?? groupColor ?? "primary"]],
          controlClassName
        )}
        {...rest}
      >
        <CheckboxPrimitive.Indicator keepMounted className={checkboxIndicator}>
          <IconCheck />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {children ? <span className={selectionContent}>{children}</span> : null}
    </label>
  )
})
