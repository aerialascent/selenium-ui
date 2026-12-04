import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { cn, cx } from "../lib/cx"

export type AvatarSize = "sm" | "md" | "lg"
export type AvatarProps = AvatarPrimitive.Root.Props & { size?: AvatarSize }
export type AvatarImageProps = AvatarPrimitive.Image.Props
export type AvatarFallbackProps = AvatarPrimitive.Fallback.Props
export type AvatarGroupProps = React.ComponentPropsWithoutRef<"div">

const avatarSizes: Record<AvatarSize, string> = {
  sm: "size-8 text-[13px]",
  md: "size-10 text-[15px]",
  lg: "size-14 text-[20px]",
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { size = "md", className, ...rest },
  ref
) {
  return (
    <AvatarPrimitive.Root
      ref={ref}
      className={cx(
        [
          "sl-avatar relative inline-flex flex-none select-none items-center justify-center overflow-hidden rounded-full bg-elevated-10 align-middle font-medium text-secondary",
          avatarSizes[size],
        ],
        className
      )}
      {...rest}
    />
  )
})

export const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(function AvatarImage(
  { className, ...rest },
  ref
) {
  return <AvatarPrimitive.Image ref={ref} className={cx("size-full object-cover", className)} {...rest} />
})

export const AvatarFallback = React.forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  function AvatarFallback({ className, ...rest }, ref) {
    return (
      <AvatarPrimitive.Fallback
        ref={ref}
        className={cx("flex size-full items-center justify-center uppercase", className)}
        {...rest}
      />
    )
  }
)

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { className, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center -space-x-2 [&>.sl-avatar]:outline [&>.sl-avatar]:outline-2 [&>.sl-avatar]:outline-[var(--sl-background)]",
        className
      )}
      {...rest}
    />
  )
})
