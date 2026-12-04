import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"
import { cx } from "../lib/cx"
import { dialogBackdrop, dialogPopup, overlaySurface, overlayTransition } from "../lib/styles/surface"
import { DialogFooter } from "./dialog"

export type AlertDialogProps<Payload = unknown> = AlertDialogPrimitive.Root.Props<Payload>
export type AlertDialogTriggerProps<Payload = unknown> = AlertDialogPrimitive.Trigger.Props<Payload>
export type AlertDialogContentProps = AlertDialogPrimitive.Popup.Props
export type AlertDialogTitleProps = AlertDialogPrimitive.Title.Props
export type AlertDialogDescriptionProps = AlertDialogPrimitive.Description.Props
export type AlertDialogCloseProps = AlertDialogPrimitive.Close.Props

/** A modal that interrupts for a decision: no outside-click dismissal, so one of its actions must be chosen. */
export const AlertDialog = AlertDialogPrimitive.Root

export const AlertDialogTrigger = AlertDialogPrimitive.Trigger

export const AlertDialogContent = React.forwardRef<HTMLDivElement, AlertDialogContentProps>(
  function AlertDialogContent({ className, children, ...props }, ref) {
    return (
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Backdrop className={dialogBackdrop} />
        <AlertDialogPrimitive.Popup
          ref={ref}
          className={cx([overlaySurface, dialogPopup, overlayTransition], className)}
          {...props}
        >
          {children}
        </AlertDialogPrimitive.Popup>
      </AlertDialogPrimitive.Portal>
    )
  }
)

export const AlertDialogTitle = React.forwardRef<HTMLHeadingElement, AlertDialogTitleProps>(
  function AlertDialogTitle({ className, ...props }, ref) {
    return <AlertDialogPrimitive.Title ref={ref} className={cx("sl-heading", className)} {...props} />
  }
)

export const AlertDialogDescription = React.forwardRef<HTMLParagraphElement, AlertDialogDescriptionProps>(
  function AlertDialogDescription({ className, ...props }, ref) {
    return <AlertDialogPrimitive.Description ref={ref} className={cx("sl-body", className)} {...props} />
  }
)

export const AlertDialogFooter = DialogFooter

/** Dismisses without acting. Render it as a `Button`: `<AlertDialogCancel render={<Button transparent />}>`. */
export const AlertDialogCancel = AlertDialogPrimitive.Close

/** Confirms the decision and closes. Render it as a `Button`: `<AlertDialogAction render={<Button primary />}>`. */
export const AlertDialogAction = AlertDialogPrimitive.Close
