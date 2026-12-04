import { forwardRef, type HTMLAttributes } from "react"
import { cn } from "../lib/cx"
import type { ThemeColor } from "../lib/colors"

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  color?: ThemeColor
  variant?: "soft" | "solid" | "outline"
}

const badgeBase =
  "sl-badge inline-flex w-fit items-center gap-1 whitespace-nowrap rounded-full px-[10px] py-[3px] text-[13px] font-medium leading-[122%] [&_svg]:size-[14px] [&_svg]:flex-none"

const badgeColors: Record<NonNullable<BadgeProps["variant"]>, Record<ThemeColor, string>> = {
  soft: {
    default: "bg-elevated-10 text-primary",
    primary: "bg-sl-blue/15 text-sl-blue",
    secondary: "bg-primary/10 text-primary",
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-warning",
    danger: "bg-danger/15 text-danger",
  },
  solid: {
    default: "bg-elevated-50 text-primary",
    primary: "bg-sl-blue text-on-accent",
    secondary: "bg-primary text-on-secondary",
    success: "bg-success text-on-success",
    warning: "bg-warning text-on-warning",
    danger: "bg-danger text-on-danger",
  },
  outline: {
    default: "text-primary outline-elevated-25",
    primary: "text-sl-blue outline-sl-blue",
    secondary: "text-primary outline-primary",
    success: "text-success outline-success",
    warning: "text-warning outline-warning",
    danger: "text-danger outline-danger",
  },
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { color = "default", variant = "soft", className, ...rest },
  ref
) {
  return (
    <span
      ref={ref}
      className={cn(
        badgeBase,
        variant === "outline" && "outline outline-[1.5px] -outline-offset-[1.5px]",
        badgeColors[variant][color],
        className
      )}
      {...rest}
    />
  )
})
