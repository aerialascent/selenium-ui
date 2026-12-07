import * as React from "react"
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cx } from "../lib/cx"
import { buttonBase, disabledSurface, transparentSurface } from "../lib/styles/button"
import { fieldControlText } from "../lib/styles/field"
import { focusRing, ringColorClass, type RingProps } from "../lib/styles/ring"

export type ToolbarProps = ToolbarPrimitive.Root.Props & RingProps

export const Toolbar = React.forwardRef<HTMLDivElement, ToolbarProps>(function Toolbar(
  { className, ringColor, ...props },
  ref
) {
  return (
    <ToolbarPrimitive.Root
      ref={ref}
      className={cx(
        [
          "inline-flex w-fit items-center gap-[3px] rounded-full bg-elevated-7 p-[3px] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:rounded-[20px]",
          ringColorClass(ringColor),
        ],
        className
      )}
      {...props}
    />
  )
})

const toolbarButton = [
  "sl-button",
  buttonBase,
  transparentSurface,
  disabledSurface,
  "data-[pressed]:bg-elevated-25 data-[pressed]:hover:bg-elevated-30",
]

export type ToolbarButtonProps = ToolbarPrimitive.Button.Props

export const ToolbarButton = React.forwardRef<HTMLButtonElement, ToolbarButtonProps>(function ToolbarButton(
  { className, ...props },
  ref
) {
  return <ToolbarPrimitive.Button ref={ref} className={cx(toolbarButton, className)} {...props} />
})

export type ToolbarToggleProps = Omit<TogglePrimitive.Props, "render" | "className"> & { className?: string }

/** A pressable toggle that takes part in the toolbar's arrow-key navigation. */
export const ToolbarToggle = React.forwardRef<HTMLButtonElement, ToolbarToggleProps>(function ToolbarToggle(
  { className, disabled, ...props },
  ref
) {
  return (
    <ToolbarPrimitive.Button
      ref={ref}
      disabled={disabled}
      focusableWhenDisabled={false}
      render={<TogglePrimitive {...props} />}
      className={cx(toolbarButton, className)}
    />
  )
})

export type ToolbarGroupProps = ToolbarPrimitive.Group.Props

export const ToolbarGroup = React.forwardRef<HTMLDivElement, ToolbarGroupProps>(function ToolbarGroup(
  { className, ...props },
  ref
) {
  return <ToolbarPrimitive.Group ref={ref} className={cx("flex items-center gap-[3px] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch", className)} {...props} />
})

export type ToolbarSeparatorProps = ToolbarPrimitive.Separator.Props

export const ToolbarSeparator = React.forwardRef<HTMLDivElement, ToolbarSeparatorProps>(function ToolbarSeparator(
  { className, ...props },
  ref
) {
  return (
    <ToolbarPrimitive.Separator
      ref={ref}
      className={cx(
        "shrink-0 bg-elevated-15 data-[orientation=vertical]:mx-[4px] data-[orientation=vertical]:my-[8px] data-[orientation=vertical]:w-[1.5px] data-[orientation=vertical]:self-stretch data-[orientation=horizontal]:mx-[8px] data-[orientation=horizontal]:my-[4px] data-[orientation=horizontal]:h-[1.5px] data-[orientation=horizontal]:self-stretch",
        className
      )}
      {...props}
    />
  )
})

export type ToolbarLinkProps = ToolbarPrimitive.Link.Props

export const ToolbarLink = React.forwardRef<HTMLAnchorElement, ToolbarLinkProps>(function ToolbarLink(
  { className, ...props },
  ref
) {
  return <ToolbarPrimitive.Link ref={ref} className={cx(toolbarButton, className)} {...props} />
})

export type ToolbarInputProps = ToolbarPrimitive.Input.Props

export const ToolbarInput = React.forwardRef<HTMLInputElement, ToolbarInputProps>(function ToolbarInput(
  { className, ...props },
  ref
) {
  return (
    <ToolbarPrimitive.Input
      ref={ref}
      className={cx(
        [
          "min-h-[38px] min-w-0 rounded-full bg-elevated-7 px-4 text-primary [--input-font-size:16px] [--input-line-height:122%] hover:bg-elevated-10 focus:bg-elevated-10 data-[disabled]:opacity-50 data-[disabled]:hover:bg-elevated-7",
          fieldControlText,
          focusRing,
        ],
        className
      )}
      {...props}
    />
  )
})
