import type { ThemeColor } from "../colors"

/**
 * Focus ring colour is read from the inherited `--sl-ring` custom property, falling back to the
 * accent colour. Setting `ringColor` on any component therefore also recolours the rings of
 * focusable descendants (groups, tab lists, accordions, ...).
 */
// Keep the colour formula below in sync with base.css and slider.tsx (Tailwind needs literal strings).

export const focusRing =
  "outline-hidden focus-visible:ring-3 focus-visible:ring-[color:color-mix(in_srgb,var(--sl-ring,var(--sl-accent))_35%,transparent)]"

export const focusRingWithin =
  "focus-within:ring-3 focus-within:ring-[color:color-mix(in_srgb,var(--sl-ring,var(--sl-accent))_35%,transparent)]"

const ringColorClasses: Record<ThemeColor, string> = {
  default: "[--sl-ring:var(--sl-elevated)]",
  primary: "[--sl-ring:var(--sl-accent)]",
  secondary: "[--sl-ring:var(--sl-foreground)]",
  success: "[--sl-ring:var(--sl-success)]",
  warning: "[--sl-ring:var(--sl-warning)]",
  danger: "[--sl-ring:var(--sl-danger)]",
}

export type RingProps = {
  /** Colour of the keyboard focus ring. Defaults to `primary`. */
  ringColor?: ThemeColor
}

export const ringColorClass = (ringColor: ThemeColor | undefined) =>
  ringColor ? ringColorClasses[ringColor] : undefined
