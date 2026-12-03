import type { ThemeColor } from "../colors"

export type CustomButtonColor = Exclude<ThemeColor, "default" | "primary">

export const customButtonColor = (color: ThemeColor): CustomButtonColor | undefined =>
  color === "default" || color === "primary" ? undefined : color

export const buttonBase = [
  "inline-flex min-h-[38px] items-center gap-[7px] rounded-[19px] px-4 py-[9px] text-[16px] text-center text-primary no-underline",
  "cursor-pointer select-none will-change-transform [-webkit-user-drag:none]",
  "transition-[background-color,scale,opacity,color] duration-200",
  "active:scale-[0.97]",
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary",
  "data-[circle]:size-[38px] data-[circle]:justify-center data-[circle]:p-0",
  "[&:not([data-card]):not([data-circle]):has(svg)]:ps-[14px]",
  "[&:is(:disabled,[data-disabled])]:pointer-events-none [&:is(:disabled,[data-disabled])]:text-tertiary!",
  "[&:is(:disabled,[data-disabled])>*>p]:text-inherit [&:is(:disabled,[data-disabled])>*>p]:opacity-70",
  "[&:is(:disabled,[data-disabled])>*:not(svg)]:opacity-70",
  "[&>*:not(svg)]:transition-[opacity,color] [&>*:not(svg)]:duration-200 [&>*>p]:transition-[opacity,color] [&>*>p]:duration-200",
  "[&_svg]:size-[18px] [&_svg]:flex-none [&_svg]:stroke-[1.8px]",
].join(" ")

export const buttonSurface =
  "bg-elevated-7 hover:bg-elevated-10 active:bg-elevated-15 hover:active:bg-elevated-15"

export const disabledSurface = [
  "[&:is(:disabled,[data-disabled]):not([data-transparent],[data-pressed],[data-selected])]:bg-elevated-5!",
  "[&:is(:disabled,[data-disabled]):is([data-pressed],[data-selected])]:bg-elevated-15!",
].join(" ")

export const transparentSurface =
  "bg-transparent hover:bg-elevated-10 active:bg-elevated-15 hover:active:bg-elevated-15"

const buttonVariants = [
  "data-[transparent]:bg-transparent data-[transparent]:hover:bg-elevated-10 data-[transparent]:active:bg-elevated-15",
  "data-[primary]:bg-sl-blue data-[primary]:text-sl-white data-[primary]:hover:bg-sl-blue-hover data-[primary]:active:bg-sl-blue-press data-[primary]:hover:active:bg-sl-blue-press",
  "[&[data-selected]:not([data-primary]):not([data-color]):not([data-transparent])]:bg-elevated-25 [&[data-selected]:not([data-primary]):not([data-color]):not([data-transparent])]:text-primary [&[data-selected]:not([data-primary]):not([data-color]):not([data-transparent])]:hover:bg-elevated-30 [&[data-selected]:not([data-primary]):not([data-color]):not([data-transparent])]:active:bg-elevated-30",
].join(" ")

const cardVariant = [
  "data-[card]:min-h-0 data-[card]:w-full data-[card]:gap-[var(--sl-gap-3)] data-[card]:rounded-[14px] data-[card]:px-[18px] data-[card]:py-[14px] data-[card]:text-left [&[data-card]:active]:scale-100",
  "[&[data-card]_svg]:size-[21px]",
].join(" ")

export const buttonStyles = [buttonBase, buttonSurface, disabledSurface, buttonVariants, cardVariant].join(" ")
