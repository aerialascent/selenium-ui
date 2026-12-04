import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn, cx } from "../lib/cx"
import { menuIndicator, menuItem, menuPopup } from "../lib/styles/menu"
import { IconCheck, IconChevronRight } from "./icons"
import { Separator } from "./separator"

type PositionerProps = MenuPrimitive.Positioner.Props

export type DropdownMenuProps = MenuPrimitive.Root.Props
export type DropdownMenuTriggerProps = MenuPrimitive.Trigger.Props
export interface DropdownMenuContentProps extends MenuPrimitive.Popup.Props {
  side?: PositionerProps["side"]
  align?: PositionerProps["align"]
  sideOffset?: PositionerProps["sideOffset"]
  alignOffset?: PositionerProps["alignOffset"]
  collisionPadding?: PositionerProps["collisionPadding"]
  anchor?: PositionerProps["anchor"]
}
export type DropdownMenuItemProps = MenuPrimitive.Item.Props & { destructive?: boolean }
export type DropdownMenuCheckboxItemProps = MenuPrimitive.CheckboxItem.Props
export type DropdownMenuRadioGroupProps = MenuPrimitive.RadioGroup.Props
export type DropdownMenuRadioItemProps = MenuPrimitive.RadioItem.Props
export type DropdownMenuGroupProps = MenuPrimitive.Group.Props
export type DropdownMenuLabelProps = MenuPrimitive.GroupLabel.Props
export type DropdownMenuSeparatorProps = React.ComponentPropsWithoutRef<typeof Separator>
export type DropdownMenuSubProps = MenuPrimitive.SubmenuRoot.Props
export type DropdownMenuSubTriggerProps = MenuPrimitive.SubmenuTrigger.Props

export const DropdownMenu = MenuPrimitive.Root

export const DropdownMenuTrigger = MenuPrimitive.Trigger

export const DropdownMenuContent = React.forwardRef<HTMLDivElement, DropdownMenuContentProps>(
  function DropdownMenuContent(
    { side, align, sideOffset = 6, alignOffset, collisionPadding, anchor, className, children, ...props },
    ref
  ) {
    return (
      <MenuPrimitive.Portal>
        <MenuPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionPadding={collisionPadding}
          anchor={anchor}
          className="z-50 outline-none"
        >
          <MenuPrimitive.Popup
            ref={ref}
            className={cx(
              menuPopup,
              className
            )}
            {...props}
          >
            {children}
          </MenuPrimitive.Popup>
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    )
  }
)

export const DropdownMenuItem = React.forwardRef<HTMLElement, DropdownMenuItemProps>(
  function DropdownMenuItem({ destructive, className, ...rest }, ref) {
    return (
      <MenuPrimitive.Item
        ref={ref}
        className={cx([menuItem, destructive && "text-danger"], className)}
        {...rest}
      />
    )
  }
)

export const DropdownMenuCheckboxItem = React.forwardRef<HTMLElement, DropdownMenuCheckboxItemProps>(
  function DropdownMenuCheckboxItem({ className, children, ...rest }, ref) {
    return (
      <MenuPrimitive.CheckboxItem ref={ref} className={cx(menuItem, className)} {...rest}>
        <span className="min-w-0 flex-1 truncate">{children}</span>
        <MenuPrimitive.CheckboxItemIndicator className={menuIndicator}>
          <IconCheck />
        </MenuPrimitive.CheckboxItemIndicator>
      </MenuPrimitive.CheckboxItem>
    )
  }
)

export const DropdownMenuRadioGroup = MenuPrimitive.RadioGroup

export const DropdownMenuRadioItem = React.forwardRef<HTMLElement, DropdownMenuRadioItemProps>(
  function DropdownMenuRadioItem({ className, children, ...rest }, ref) {
    return (
      <MenuPrimitive.RadioItem ref={ref} className={cx(menuItem, className)} {...rest}>
        <span className="min-w-0 flex-1 truncate">{children}</span>
        <MenuPrimitive.RadioItemIndicator className={menuIndicator}>
          <IconCheck />
        </MenuPrimitive.RadioItemIndicator>
      </MenuPrimitive.RadioItem>
    )
  }
)

export const DropdownMenuGroup = MenuPrimitive.Group

export const DropdownMenuLabel = React.forwardRef<HTMLDivElement, DropdownMenuLabelProps>(
  function DropdownMenuLabel({ className, ...rest }, ref) {
    return (
      <MenuPrimitive.GroupLabel
        ref={ref}
        className={cx("px-[12px] py-[6px] text-[13px] font-medium leading-[122%] text-tertiary", className)}
        {...rest}
      />
    )
  }
)

export const DropdownMenuSeparator = React.forwardRef<HTMLDivElement, DropdownMenuSeparatorProps>(
  function DropdownMenuSeparator({ className, ...rest }, ref) {
    return <Separator ref={ref} className={cx("my-[4px]", className as string | undefined)} {...rest} />
  }
)

/** Content for a nested `DropdownMenuSub`: opens flush against its trigger instead of floating off it. */
export const DropdownMenuSubContent = React.forwardRef<HTMLDivElement, DropdownMenuContentProps>(
  function DropdownMenuSubContent({ sideOffset = 0, alignOffset = -4, ...props }, ref) {
    return <DropdownMenuContent ref={ref} sideOffset={sideOffset} alignOffset={alignOffset} {...props} />
  }
)

export const DropdownMenuSub = MenuPrimitive.SubmenuRoot

export const DropdownMenuSubTrigger = React.forwardRef<HTMLElement, DropdownMenuSubTriggerProps>(
  function DropdownMenuSubTrigger({ className, children, ...rest }, ref) {
    return (
      <MenuPrimitive.SubmenuTrigger ref={ref} className={cx(menuItem, className)} {...rest}>
        <span className="min-w-0 flex-1 truncate">{children}</span>
        <IconChevronRight className="ml-auto" />
      </MenuPrimitive.SubmenuTrigger>
    )
  }
)

export const DropdownMenuShortcut = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<"span">>(
  function DropdownMenuShortcut({ className, ...rest }, ref) {
    return <span ref={ref} className={cn("ml-auto pl-4 text-[13px] text-tertiary", className)} {...rest} />
  }
)
