import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar"
import { cx } from "../lib/cx"
import { focusRing } from "../lib/styles/ring"
import {
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  type DropdownMenuContentProps,
} from "./dropdown-menu"

export type MenubarProps = MenubarPrimitive.Props
export type MenubarMenuProps = MenuPrimitive.Root.Props
export type MenubarTriggerProps = MenuPrimitive.Trigger.Props
export type MenubarContentProps = DropdownMenuContentProps

export const Menubar = React.forwardRef<HTMLDivElement, MenubarProps>(function Menubar(
  { className, ...props },
  ref
) {
  return (
    <MenubarPrimitive
      ref={ref}
      className={cx("inline-flex items-center gap-[2px] rounded-[19px] bg-elevated-7 p-[4px]", className)}
      {...props}
    />
  )
})

export const MenubarMenu = MenuPrimitive.Root

export const MenubarTrigger = React.forwardRef<HTMLButtonElement, MenubarTriggerProps>(
  function MenubarTrigger({ className, ...props }, ref) {
    return (
      <MenuPrimitive.Trigger
        ref={ref}
        className={cx(
          [
            "min-h-[30px] cursor-pointer select-none rounded-[15px] px-[12px] text-[15px] font-medium text-primary transition-colors duration-200 hover:bg-elevated-10 data-[popup-open]:bg-elevated-15",
            focusRing,
          ],
          className
        )}
        {...props}
      />
    )
  }
)

export const MenubarContent = React.forwardRef<HTMLDivElement, MenubarContentProps>(
  function MenubarContent({ align = "start", sideOffset = 8, ...props }, ref) {
    return <DropdownMenuContent ref={ref} align={align} sideOffset={sideOffset} {...props} />
  }
)

// Items are shared with `DropdownMenu`: they are the same Base UI menu parts.
export const MenubarItem = DropdownMenuItem
export const MenubarCheckboxItem = DropdownMenuCheckboxItem
export const MenubarRadioGroup = DropdownMenuRadioGroup
export const MenubarRadioItem = DropdownMenuRadioItem
export const MenubarGroup = DropdownMenuGroup
export const MenubarLabel = DropdownMenuLabel
export const MenubarSeparator = DropdownMenuSeparator
export const MenubarShortcut = DropdownMenuShortcut
export const MenubarSub = DropdownMenuSub
export const MenubarSubContent = DropdownMenuSubContent
export const MenubarSubTrigger = DropdownMenuSubTrigger
