import { createElement, forwardRef, type HTMLAttributes, type ReactNode } from "react"
import { cn } from "../lib/cx"

export type TextVariant = "display" | "title" | "heading" | "subheading" | "body" | "caption"
export type TextTone = "primary" | "secondary" | "tertiary" | "white"
export type TextTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div"

type BaseProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  children: ReactNode
  tone?: TextTone
  center?: boolean
}

export type TextProps = BaseProps &
  ({ variant?: TextVariant; tag?: never } | { tag: TextTag; variant?: never })

const defaultTags: Record<TextVariant, TextTag> = {
  display: "h1",
  title: "h2",
  heading: "h3",
  subheading: "h4",
  body: "p",
  caption: "p",
}

const variantClasses: Record<TextVariant, string> = {
  display: "sl-display",
  title: "sl-title",
  heading: "sl-heading",
  subheading: "sl-subheading",
  body: "sl-body",
  caption: "sl-caption",
}

const toneClasses: Record<TextTone, string> = {
  primary: "sl-tone-primary",
  secondary: "sl-tone-secondary",
  tertiary: "sl-tone-tertiary",
  white: "sl-tone-white",
}

export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { children, variant = "body", tone, tag, center = false, className, ...rest },
  ref
) {
  return createElement(
    tag ?? defaultTags[variant],
    {
      ref,
      className: cn(
        "m-0",
        variantClasses[variant],
        tone && toneClasses[tone],
        center && "sl-center",
        className
      ),
      ...rest,
    },
    children
  )
})
