import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn, cx } from "../lib/cx"
import { overlaySurface, overlayTransition } from "../lib/styles/surface"

export type DialogProps<Payload = unknown> = DialogPrimitive.Root.Props<Payload>
export type DialogTriggerProps<Payload = unknown> = DialogPrimitive.Trigger.Props<Payload>
export type DialogContentProps = DialogPrimitive.Popup.Props
export type DialogTitleProps = DialogPrimitive.Title.Props
export type DialogDescriptionProps = DialogPrimitive.Description.Props
export type DialogCloseProps = DialogPrimitive.Close.Props
export type DialogFooterProps = React.ComponentPropsWithoutRef<"div">

export const Dialog = DialogPrimitive.Root

export const DialogTrigger = DialogPrimitive.Trigger

export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  function DialogContent({ className, children, ...props }, ref) {
    return (
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[12px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-150" />
        <DialogPrimitive.Popup
          ref={ref}
          className={cx(
            [
              overlaySurface,
              "fixed top-1/2 left-1/2 z-50 flex w-[min(28rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 overflow-y-auto rounded-card p-6",
              overlayTransition,
            ],
            className
          )}
          {...props}
        >
          {children}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    )
  }
)

export const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  function DialogTitle({ className, ...props }, ref) {
    return <DialogPrimitive.Title ref={ref} className={cx("sl-heading", className)} {...props} />
  }
)

export const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  function DialogDescription({ className, ...props }, ref) {
    return <DialogPrimitive.Description ref={ref} className={cx("sl-body", className)} {...props} />
  }
)

export const DialogClose = DialogPrimitive.Close

export const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  function DialogFooter({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn("flex flex-wrap items-center justify-end gap-2 pt-2", className)}
        {...props}
      />
    )
  }
)
