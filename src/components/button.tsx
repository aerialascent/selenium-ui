import { forwardRef } from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cx } from "../lib/cx"
import { buttonColors, type ThemeColor } from "../lib/colors"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { buttonStyles, customButtonColor } from "../lib/styles/button"

type ButtonVariantProps =
  | { primary?: boolean; transparent?: false }
  | { primary?: false; transparent?: boolean }

export type ButtonProps = Omit<ButtonPrimitive.Props, "type"> & {
  type?: "button" | "submit" | "reset"
  card?: boolean
  selected?: boolean
  circle?: boolean
  color?: ThemeColor
} & RingProps &
  ButtonVariantProps

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  {
    className,
    type = "button",
    primary = false,
    card = false,
    selected = false,
    circle = false,
    transparent = false,
    color = "default",
    ringColor,
    ...rest
  },
  ref
) {
  const custom = customButtonColor(color)

  return (
    <ButtonPrimitive
      ref={ref}
      type={type}
      className={cx(["sl-button", buttonStyles, custom && buttonColors[custom], ringColorClass(ringColor)], className)}
      data-primary={primary || color === "primary" || undefined}
      data-color={custom}
      data-card={card || undefined}
      data-selected={selected || undefined}
      data-circle={circle || undefined}
      data-transparent={transparent || undefined}
      {...rest}
    />
  )
})
