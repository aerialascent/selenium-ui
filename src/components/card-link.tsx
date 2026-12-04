import { forwardRef, type AnchorHTMLAttributes } from "react"
import { cn } from "../lib/cx"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { buttonStyles } from "../lib/styles/button"
import { IconExternalLink } from "./icons"

export type CardLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "title" | "href" | "children"
> & {
  title: string
  desc: string
  href: string
  disabled?: boolean
} & RingProps

export const CardLink = forwardRef<HTMLAnchorElement, CardLinkProps>(function CardLink(
  { title, desc, href, disabled, ringColor, className, ...rest },
  ref
) {
  return (
    <a
      ref={ref}
      className={cn("sl-button", buttonStyles, "items-start", ringColorClass(ringColor), className)}
      data-card=""
      data-disabled={disabled || undefined}
      href={disabled ? undefined : href}
      target="_blank"
      rel="noopener noreferrer"
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : undefined}
      {...rest}
    >
      <div className="flex w-full flex-col gap-1 overflow-hidden">
        <h4>{title}</h4>
        <p>{desc}</p>
      </div>
      <IconExternalLink />
    </a>
  )
})
