import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn, cx } from "../lib/cx"
import { overlaySurface } from "../lib/styles/surface"
import { Button } from "./button"
import { IconX } from "./icons"

export type SheetSide = "top" | "right" | "bottom" | "left"

export type SheetProps<Payload = unknown> = DialogPrimitive.Root.Props<Payload>
export type SheetTriggerProps<Payload = unknown> = DialogPrimitive.Trigger.Props<Payload>
export type SheetContentProps = DialogPrimitive.Popup.Props & {
  side?: SheetSide
  /** Render the close button in the top-right corner. Defaults to `true`. */
  showClose?: boolean
}
export type SheetTitleProps = DialogPrimitive.Title.Props
export type SheetDescriptionProps = DialogPrimitive.Description.Props
export type SheetCloseProps = DialogPrimitive.Close.Props
export type SheetHeaderProps = React.ComponentPropsWithoutRef<"div">
export type SheetFooterProps = React.ComponentPropsWithoutRef<"div">

const sheetSides: Record<SheetSide, string> = {
  right:
    "inset-y-0 right-0 w-[min(24rem,calc(100vw-3rem))] rounded-l-card data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
  left: "inset-y-0 left-0 w-[min(24rem,calc(100vw-3rem))] rounded-r-card data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full",
  top: "inset-x-0 top-0 max-h-[80dvh] rounded-b-card data-[starting-style]:-translate-y-full data-[ending-style]:-translate-y-full",
  bottom:
    "inset-x-0 bottom-0 max-h-[80dvh] rounded-t-card data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full",
}

export const Sheet = DialogPrimitive.Root

export const SheetTrigger = DialogPrimitive.Trigger

export const SheetClose = DialogPrimitive.Close

export const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(function SheetContent(
  { side = "right", showClose = true, className, children, ...rest },
  ref
) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[12px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-150" />
      <DialogPrimitive.Popup
        ref={ref}
        className={cx(
          [
            overlaySurface,
            "fixed z-50 flex flex-col gap-3 overflow-y-auto p-6 transition-transform duration-300 ease-out data-[ending-style]:duration-200",
            sheetSides[side],
          ],
          className
        )}
        {...rest}
      >
        {children}
        {showClose ? (
          <DialogPrimitive.Close
            aria-label="Close"
            render={<Button circle transparent className="absolute top-4 right-4" />}
          >
            <IconX />
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  )
})

export const SheetHeader = React.forwardRef<HTMLDivElement, SheetHeaderProps>(function SheetHeader(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cn("flex flex-col gap-1 pr-10", className)} {...rest} />
})

export const SheetTitle = React.forwardRef<HTMLHeadingElement, SheetTitleProps>(function SheetTitle(
  { className, ...rest },
  ref
) {
  return <DialogPrimitive.Title ref={ref} className={cx("sl-heading", className)} {...rest} />
})

export const SheetDescription = React.forwardRef<HTMLParagraphElement, SheetDescriptionProps>(
  function SheetDescription({ className, ...rest }, ref) {
    return <DialogPrimitive.Description ref={ref} className={cx("sl-body", className)} {...rest} />
  }
)

export const SheetFooter = React.forwardRef<HTMLDivElement, SheetFooterProps>(function SheetFooter(
  { className, ...rest },
  ref
) {
  return <div ref={ref} className={cn("mt-auto flex flex-wrap items-center justify-end gap-2 pt-2", className)} {...rest} />
})
