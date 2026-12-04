import * as React from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn, cx } from "../lib/cx"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { selectGroupLabel, selectItem } from "../lib/styles/select"
import { dialogBackdrop, glassSurface, overlaySurface, overlayTransition } from "../lib/styles/surface"
import { IconSearch } from "./icons"

export type CommandProps<Item = unknown> = Omit<
  AutocompletePrimitive.Root.Props<Item>,
  "open" | "inline" | "children"
> &
  RingProps & {
    className?: string
    children?: React.ReactNode
  }

/**
 * Command palette built on Base UI's inline Autocomplete. Pass `items` (optionally grouped as
 * `{ value, items }[]`) and render them through `CommandList` / `CommandGroup` function children.
 */
export const Command = React.forwardRef(function Command<Item = unknown>(
  { className, ringColor, children, autoHighlight = "always", keepHighlight = true, ...rest }: CommandProps<Item>,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  return (
    <div
      ref={ref}
      className={cn(
        "sl-command flex w-full flex-col overflow-hidden rounded-card bg-surface text-primary",
        ringColorClass(ringColor),
        className
      )}
    >
      <AutocompletePrimitive.Root
        open
        inline
        autoHighlight={autoHighlight}
        keepHighlight={keepHighlight}
        {...(rest as AutocompletePrimitive.Root.Props<unknown>)}
      >
        {children}
      </AutocompletePrimitive.Root>
    </div>
  )
}) as <Item = unknown>(props: CommandProps<Item> & React.RefAttributes<HTMLDivElement>) => React.ReactElement

export type CommandInputProps = Omit<AutocompletePrimitive.Input.Props, "className"> & { className?: string }

export const CommandInput = React.forwardRef<HTMLInputElement, CommandInputProps>(function CommandInput(
  { className, ...rest },
  ref
) {
  return (
    <AutocompletePrimitive.InputGroup
      className="flex cursor-text items-center gap-[10px] border-b-[1.5px] border-elevated-10 px-4"
    >
      <IconSearch aria-hidden="true" className="size-[18px] flex-none text-tertiary [stroke-width:1.8px]" />
      <AutocompletePrimitive.Input
        ref={ref}
        className={cx(
          "h-[48px] w-full min-w-0 border-0 bg-transparent p-0 text-[16px] font-medium text-primary outline-none [font-family:inherit] placeholder:font-medium placeholder:text-tertiary",
          className
        )}
        {...rest}
      />
    </AutocompletePrimitive.InputGroup>
  )
})

export type CommandListProps = AutocompletePrimitive.List.Props & {
  emptyMessage?: React.ReactNode
}

export const CommandList = React.forwardRef<HTMLDivElement, CommandListProps>(function CommandList(
  { className, emptyMessage = "No results found.", ...rest },
  ref
) {
  return (
    <div className="flex max-h-[min(60dvh,24rem)] min-h-0 flex-col overflow-y-auto overscroll-contain">
      <AutocompletePrimitive.Empty className="px-4 py-8 text-center text-[16px] text-tertiary empty:hidden">
        {emptyMessage}
      </AutocompletePrimitive.Empty>
      <AutocompletePrimitive.List
        ref={ref}
        className={cx("p-[8px] outline-none empty:hidden", className)}
        {...rest}
      />
    </div>
  )
})

export type CommandGroupProps<Item = unknown> = Omit<
  AutocompletePrimitive.Group.Props,
  "items" | "children"
> & {
  heading?: React.ReactNode
  items: readonly Item[]
  children: (item: Item, index: number) => React.ReactNode
}

export function CommandGroup<Item = unknown>({
  heading,
  items,
  children,
  className,
  ...rest
}: CommandGroupProps<Item>) {
  return (
    <AutocompletePrimitive.Group items={items} className={cn("not-last:mb-[4px]", className)} {...rest}>
      {heading ? (
        <AutocompletePrimitive.GroupLabel className={selectGroupLabel}>{heading}</AutocompletePrimitive.GroupLabel>
      ) : null}
      <AutocompletePrimitive.Collection>{children}</AutocompletePrimitive.Collection>
    </AutocompletePrimitive.Group>
  )
}

export type CommandItemProps = AutocompletePrimitive.Item.Props

export const CommandItem = React.forwardRef<HTMLDivElement, CommandItemProps>(function CommandItem(
  { className, ...rest },
  ref
) {
  return (
    <AutocompletePrimitive.Item
      ref={ref}
      className={cx([selectItem, "justify-start rounded-mid [&_svg]:size-[16px] [&_svg]:flex-none"], className)}
      {...rest}
    />
  )
})

export type CommandShortcutProps = React.ComponentPropsWithoutRef<"span">

export const CommandShortcut = React.forwardRef<HTMLSpanElement, CommandShortcutProps>(
  function CommandShortcut({ className, ...rest }, ref) {
    return (
      <span
        ref={ref}
        className={cn("ml-auto flex-none text-[13px] tracking-wide text-tertiary", className)}
        {...rest}
      />
    )
  }
)

export type CommandSeparatorProps = AutocompletePrimitive.Separator.Props

export const CommandSeparator = React.forwardRef<HTMLDivElement, CommandSeparatorProps>(
  function CommandSeparator({ className, ...rest }, ref) {
    return (
      <AutocompletePrimitive.Separator
        ref={ref}
        className={cx("mx-[-8px] my-[4px] h-[1.5px] bg-elevated-10", className)}
        {...rest}
      />
    )
  }
)

export type CommandDialogContentProps = DialogPrimitive.Popup.Props

/** Use inside `Dialog`: `<Dialog><CommandDialogContent><Command>…</Command></CommandDialogContent></Dialog>`. */
export const CommandDialogContent = React.forwardRef<HTMLDivElement, CommandDialogContentProps>(
  function CommandDialogContent({ className, children, ...rest }, ref) {
    return (
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className={dialogBackdrop} />
        <DialogPrimitive.Popup
          ref={ref}
          aria-label="Command palette"
          className={cx(
            [
              overlaySurface,
              glassSurface,
              overlayTransition,
              "[&_.sl-command]:bg-transparent fixed top-[15vh] left-1/2 z-50 w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-card",
            ],
            className
          )}
          {...rest}
        >
          {children}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    )
  }
)
