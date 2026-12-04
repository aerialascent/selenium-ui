import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"
import { cx } from "../lib/cx"
import { menuPopup } from "../lib/styles/menu"
import {
  DropdownMenuCheckboxItem,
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
} from "./dropdown-menu"

type PositionerProps = ContextMenuPrimitive.Positioner.Props

export type ContextMenuProps = ContextMenuPrimitive.Root.Props
export type ContextMenuTriggerProps = ContextMenuPrimitive.Trigger.Props
export interface ContextMenuContentProps extends ContextMenuPrimitive.Popup.Props {
  side?: PositionerProps["side"]
  align?: PositionerProps["align"]
  sideOffset?: PositionerProps["sideOffset"]
  alignOffset?: PositionerProps["alignOffset"]
  collisionPadding?: PositionerProps["collisionPadding"]
}

/** Opens at the pointer on right-click or long-press of its trigger area. */
export const ContextMenu = ContextMenuPrimitive.Root

export const ContextMenuTrigger = ContextMenuPrimitive.Trigger

export const ContextMenuContent = React.forwardRef<HTMLDivElement, ContextMenuContentProps>(
  function ContextMenuContent(
    { side, align, sideOffset, alignOffset, collisionPadding, className, children, ...props },
    ref
  ) {
    return (
      <ContextMenuPrimitive.Portal>
        <ContextMenuPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionPadding={collisionPadding}
          className="z-50 outline-none"
        >
          <ContextMenuPrimitive.Popup ref={ref} className={cx(menuPopup, className)} {...props}>
            {children}
          </ContextMenuPrimitive.Popup>
        </ContextMenuPrimitive.Positioner>
      </ContextMenuPrimitive.Portal>
    )
  }
)

// Items are shared with `DropdownMenu`: they are the same Base UI menu parts.
export const ContextMenuItem = DropdownMenuItem
export const ContextMenuCheckboxItem = DropdownMenuCheckboxItem
export const ContextMenuRadioGroup = DropdownMenuRadioGroup
export const ContextMenuRadioItem = DropdownMenuRadioItem
export const ContextMenuGroup = DropdownMenuGroup
export const ContextMenuLabel = DropdownMenuLabel
export const ContextMenuSeparator = DropdownMenuSeparator
export const ContextMenuShortcut = DropdownMenuShortcut
export const ContextMenuSub = DropdownMenuSub
export const ContextMenuSubContent = DropdownMenuSubContent
export const ContextMenuSubTrigger = DropdownMenuSubTrigger
