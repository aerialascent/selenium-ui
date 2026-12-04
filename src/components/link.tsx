import { forwardRef, useEffect, useState, type AnchorHTMLAttributes } from "react"
import { cn } from "../lib/cx"
import { buttonColors, type ThemeColor } from "../lib/colors"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { buttonStyles, customButtonColor } from "../lib/styles/button"

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "color"> & {
  href: string
  button?: boolean
  primary?: boolean
  color?: ThemeColor
} & RingProps

const isExternalHref = (href: string) => {
  try {
    return new URL(href, location.href).origin !== location.origin
  } catch {
    return true
  }
}

function useIsExternal(href: string) {
  const [external, setExternal] = useState(false)

  useEffect(() => {
    setExternal(isExternalHref(href))
  }, [href])

  return external
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, button = false, primary = false, color = "default", ringColor, className, target, rel, children, ...rest },
  ref
) {
  const external = useIsExternal(href)
  const custom = customButtonColor(color)

  return (
    <a
      ref={ref}
      href={href}
      target={external ? (target ?? "_blank") : undefined}
      rel={external ? (rel ?? "noopener noreferrer") : undefined}
      className={cn(ringColorClass(ringColor), button && ["sl-button", buttonStyles, "w-fit", custom && buttonColors[custom]], className)}
      data-primary={(button && (primary || color === "primary")) || undefined}
      data-color={button ? custom : undefined}
      {...rest}
    >
      {children}
    </a>
  )
})
