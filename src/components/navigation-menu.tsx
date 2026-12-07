import * as React from "react"
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import { cx } from "../lib/cx"
import { buttonBase, transparentSurface } from "../lib/styles/button"
import { focusRing } from "../lib/styles/ring"
import { glassSurface, overlaySurface } from "../lib/styles/surface"
import { IconChevronDown } from "./icons"

type PositionerProps = NavigationMenuPrimitive.Positioner.Props

export interface NavigationMenuProps extends NavigationMenuPrimitive.Root.Props {
  /** Distance between the bar and the floating panel, in pixels. */
  sideOffset?: PositionerProps["sideOffset"]
  /** Alignment of the panel against the active trigger. */
  align?: PositionerProps["align"]
  /** Extra classes for the floating panel. */
  popupClassName?: string
}

/**
 * Renders the bar and, below it, one floating panel shared by every `NavigationMenuContent`. The panel
 * resizes and slides between items, so there is no separate viewport part to render.
 */
export const NavigationMenu = React.forwardRef<HTMLElement, NavigationMenuProps>(function NavigationMenu(
  { className, children, sideOffset = 8, align = "center", popupClassName, ...props },
  ref
) {
  return (
    <NavigationMenuPrimitive.Root ref={ref} className={cx("relative inline-flex", className)} {...props}>
      {children}
      <NavigationMenuPrimitive.Portal>
        <NavigationMenuPrimitive.Positioner
          sideOffset={sideOffset}
          align={align}
          collisionPadding={12}
          className="z-50 h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-[instant]:transition-none"
        >
          <NavigationMenuPrimitive.Popup
            className={cx(
              [
                overlaySurface,
                glassSurface,
                "relative h-[var(--popup-height)] w-[var(--popup-width)] origin-[var(--transform-origin)] rounded-card",
                "transition-[opacity,scale,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                "data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:duration-150",
              ],
              popupClassName
            )}
          >
            <NavigationMenuPrimitive.Viewport className="relative h-full w-full overflow-hidden rounded-card" />
          </NavigationMenuPrimitive.Popup>
        </NavigationMenuPrimitive.Positioner>
      </NavigationMenuPrimitive.Portal>
    </NavigationMenuPrimitive.Root>
  )
})

export type NavigationMenuListProps = NavigationMenuPrimitive.List.Props

export const NavigationMenuList = React.forwardRef<HTMLUListElement, NavigationMenuListProps>(
  function NavigationMenuList({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.List
        ref={ref}
        className={cx("m-0 inline-flex list-none items-center gap-[3px] rounded-full bg-elevated-7 p-[3px]", className)}
        {...props}
      />
    )
  }
)

export type NavigationMenuItemProps = NavigationMenuPrimitive.Item.Props

export const NavigationMenuItem = NavigationMenuPrimitive.Item

const barItem = [
  "sl-button",
  buttonBase,
  transparentSurface,
  "font-medium",
  "data-[popup-open]:bg-elevated-15 data-[active]:bg-elevated-25",
]

export type NavigationMenuTriggerProps = NavigationMenuPrimitive.Trigger.Props

export const NavigationMenuTrigger = React.forwardRef<HTMLButtonElement, NavigationMenuTriggerProps>(
  function NavigationMenuTrigger({ className, children, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Trigger
        ref={ref}
        className={cx([barItem, "[&[data-popup-open]>span:last-child]:rotate-180"], className)}
        {...props}
      >
        {children}
        <NavigationMenuPrimitive.Icon className="inline-flex flex-none transition-transform duration-200">
          <IconChevronDown aria-hidden="true" />
        </NavigationMenuPrimitive.Icon>
      </NavigationMenuPrimitive.Trigger>
    )
  }
)

export type NavigationMenuContentProps = NavigationMenuPrimitive.Content.Props

export const NavigationMenuContent = React.forwardRef<HTMLDivElement, NavigationMenuContentProps>(
  function NavigationMenuContent({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Content
        ref={ref}
        className={cx(
          [
            "box-border h-full w-max min-w-[240px] max-w-[calc(100vw-2rem)] p-[6px]",
            "transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
            "data-[starting-style]:data-[activation-direction=left]:-translate-x-1/3 data-[starting-style]:data-[activation-direction=right]:translate-x-1/3",
            "data-[ending-style]:data-[activation-direction=left]:translate-x-1/3 data-[ending-style]:data-[activation-direction=right]:-translate-x-1/3",
          ],
          className
        )}
        {...props}
      />
    )
  }
)

export type NavigationMenuLinkProps = NavigationMenuPrimitive.Link.Props & {
  /** Style as a top-level item of the bar, next to the triggers, instead of a link inside a panel. */
  bar?: boolean
}

export const NavigationMenuLink = React.forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  function NavigationMenuLink({ className, bar, closeOnClick = true, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Link
        ref={ref}
        closeOnClick={closeOnClick}
        className={cx(
          bar
            ? barItem
            : [
                "flex cursor-pointer flex-col gap-[2px] rounded-[14px] p-[10px] text-[16px] leading-[122%] text-primary no-underline select-none",
                "transition-colors duration-200 hover:bg-elevated-10 data-[active]:bg-elevated-15",
                focusRing,
              ],
          className
        )}
        {...props}
      />
    )
  }
)
