import { forwardRef, useContext } from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cx } from "../lib/cx"
import { pressedColors, type ThemeColor } from "../lib/colors"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { buttonBase, buttonSurface, disabledSurface, transparentSurface } from "../lib/styles/button"
import { ToggleButtonGroupContext } from "./toggle-button-group"

export type ToggleButtonProps = Omit<TogglePrimitive.Props, "color"> & {
  circle?: boolean
  color?: ThemeColor
} & RingProps

export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(function ToggleButton(
  { circle, color, ringColor, className, ...rest },
  ref
) {
  const group = useContext(ToggleButtonGroupContext)

  return (
    <TogglePrimitive
      ref={ref}
      data-circle={circle || undefined}
      data-transparent={group ? "" : undefined}
      className={cx(
        [
          "sl-button",
          buttonBase,
          group ? transparentSurface : buttonSurface,
          disabledSurface,
          pressedColors[color ?? group?.color ?? "default"],
          ringColorClass(ringColor),
        ],
        className
      )}
      {...rest}
    />
  )
})
