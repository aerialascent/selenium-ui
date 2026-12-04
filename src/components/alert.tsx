import { forwardRef, type HTMLAttributes, type ReactNode } from "react"
import { cn } from "../lib/cx"
import type { ThemeColor } from "../lib/colors"
import { IconCheckCircle, IconError, IconInfo, IconWarning } from "./icons"

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, "color"> & {
  color?: ThemeColor
  /** Custom icon, or `false` to hide it. Defaults to one matching `color`. */
  icon?: ReactNode | false
}
export type AlertTitleProps = HTMLAttributes<HTMLHeadingElement>
export type AlertDescriptionProps = HTMLAttributes<HTMLParagraphElement>

const alertColors: Record<ThemeColor, string> = {
  default: "bg-elevated-7 [--alert-accent:var(--color-primary)]",
  primary: "bg-sl-blue/10 [--alert-accent:var(--color-sl-blue)]",
  secondary: "bg-elevated-7 [--alert-accent:var(--color-primary)]",
  success: "bg-success/10 [--alert-accent:var(--color-success)]",
  warning: "bg-warning/10 [--alert-accent:var(--color-warning)]",
  danger: "bg-danger/10 [--alert-accent:var(--color-danger)]",
}

const alertIcons: Record<ThemeColor, ReactNode> = {
  default: <IconInfo />,
  primary: <IconInfo />,
  secondary: <IconInfo />,
  success: <IconCheckCircle />,
  warning: <IconWarning />,
  danger: <IconError />,
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { color = "default", icon, className, children, role, ...rest },
  ref
) {
  const resolvedIcon = icon === undefined ? alertIcons[color] : icon
  const urgent = color === "danger" || color === "warning"

  return (
    <div
      ref={ref}
      role={role ?? (urgent ? "alert" : "status")}
      className={cn(
        "sl-alert flex w-full items-start gap-3 rounded-mid p-4 text-primary",
        alertColors[color],
        className
      )}
      {...rest}
    >
      {resolvedIcon ? (
        <span className="mt-px flex flex-none text-[var(--alert-accent)] [&_svg]:size-5">{resolvedIcon}</span>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
    </div>
  )
})

export const AlertTitle = forwardRef<HTMLHeadingElement, AlertTitleProps>(function AlertTitle(
  { className, ...rest },
  ref
) {
  return <h4 ref={ref} className={cn("text-[16px] font-semibold leading-[122%]", className)} {...rest} />
})

export const AlertDescription = forwardRef<HTMLParagraphElement, AlertDescriptionProps>(
  function AlertDescription({ className, ...rest }, ref) {
    return <p ref={ref} className={cn("text-[15px] leading-[130%] text-secondary", className)} {...rest} />
  }
)
