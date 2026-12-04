export const overlaySurface =
  "bg-surface text-primary outline outline-[1.5px] -outline-offset-[1.5px] outline-elevated-10 shadow-tooltip"

/** Translucent tinted fill with a blur, for floating popups that sit over page content. */
export const glassSurface = "bg-tooltip/60 backdrop-blur-[16px]"

export const overlayTransition =
  "transition-[opacity,scale] duration-200 ease-out data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:duration-150"

export const dialogBackdrop =
  "fixed inset-0 z-50 bg-black/30 backdrop-blur-[12px] transition-opacity duration-200 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-150"

export const dialogPopup =
  "fixed top-1/2 left-1/2 z-50 flex w-[min(28rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 overflow-y-auto rounded-card p-6"
