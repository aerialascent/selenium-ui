import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { IconX } from "./icons"
import { cn, cx } from "../lib/cx"
import { overlaySurface } from "../lib/styles/surface"

export type ToastProviderProps = ToastPrimitive.Provider.Props
export type ToasterProps = Omit<ToastPrimitive.Viewport.Props, "children">

export const ToastProvider = ToastPrimitive.Provider

export const useToast = ToastPrimitive.useToastManager

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()

  return toasts.map((toast) => (
    <ToastPrimitive.Root
      key={toast.id}
      toast={toast}
      className={cn(
        overlaySurface,
        "[--gap:12px] [--peek:12px] [--scale:calc(max(0,1_-_(var(--toast-index)_*_0.1)))] [--shrink:calc(1_-_var(--scale))] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)_*_-1_+_var(--toast-index)_*_var(--gap)_*_-1_+_var(--toast-swipe-movement-y))]",
        "absolute right-0 bottom-0 left-auto z-[calc(1000_-_var(--toast-index))] h-[var(--height)] w-full origin-bottom cursor-default rounded-[14px] p-[14px_18px] select-none",
        "translate-x-[var(--toast-swipe-movement-x)] translate-y-[calc(var(--toast-swipe-movement-y)_-_var(--toast-index)_*_var(--peek)_-_var(--shrink)_*_var(--height))] scale-[var(--scale)]",
        "transition-[translate,scale,opacity,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)_+_1px)] after:w-full after:content-['']",
        "data-[expanded]:h-[var(--toast-height)] data-[expanded]:translate-y-[var(--offset-y)] data-[expanded]:scale-100",
        "data-[starting-style]:translate-y-[150%] data-[ending-style]:translate-y-[150%] data-[ending-style]:opacity-0",
        "data-[limited]:opacity-0",
        "data-[ending-style]:data-[swipe-direction=down]:translate-y-[calc(var(--toast-swipe-movement-y)_+_150%)] data-[ending-style]:data-[swipe-direction=right]:translate-x-[calc(var(--toast-swipe-movement-x)_+_150%)] data-[ending-style]:data-[swipe-direction=left]:translate-x-[calc(var(--toast-swipe-movement-x)_-_150%)] data-[ending-style]:data-[swipe-direction=up]:translate-y-[calc(var(--toast-swipe-movement-y)_-_150%)]",
        "data-[expanded]:data-[ending-style]:data-[swipe-direction=down]:translate-y-[calc(var(--toast-swipe-movement-y)_+_150%)] data-[expanded]:data-[ending-style]:data-[swipe-direction=right]:translate-x-[calc(var(--toast-swipe-movement-x)_+_150%)]"
      )}
    >
      <ToastPrimitive.Content className="flex items-start gap-3 overflow-hidden transition-opacity duration-200 data-[behind]:pointer-events-none data-[behind]:opacity-0 data-[expanded]:pointer-events-auto data-[expanded]:opacity-100">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <ToastPrimitive.Title className="sl-subheading" />
          <ToastPrimitive.Description className="sl-body" />
        </div>
        <ToastPrimitive.Close
          aria-label="Close"
          className="-mt-1 -mr-2 inline-flex size-[30px] shrink-0 items-center justify-center rounded-full bg-elevated-7 text-primary transition-colors duration-200 hover:bg-elevated-10 active:bg-elevated-15 [&_svg]:size-4 [&_svg]:stroke-[1.8px]"
        >
          <IconX aria-hidden="true" />
        </ToastPrimitive.Close>
      </ToastPrimitive.Content>
    </ToastPrimitive.Root>
  ))
}

export const Toaster = React.forwardRef<HTMLDivElement, ToasterProps>(function Toaster(
  { className, ...props },
  ref
) {
  return (
    <ToastPrimitive.Portal>
      <ToastPrimitive.Viewport
        ref={ref}
        className={cx(
          "fixed right-4 bottom-4 z-[100] w-[360px] max-w-[calc(100vw-2rem)]",
          className
        )}
        {...props}
      >
        <ToastList />
      </ToastPrimitive.Viewport>
    </ToastPrimitive.Portal>
  )
})
