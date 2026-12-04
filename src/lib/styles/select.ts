import { cn } from "../cx"
import { glassSurface, overlaySurface, overlayTransition } from "./surface"

export const selectTrigger =
  "sl-dropdown group/field relative w-fit max-w-full min-h-[40px] cursor-pointer select-none gap-[9px] px-[16px] text-[16px] font-medium leading-[122%] [--input-icon-size:18px] [font-family:inherit] data-[popup-open]:bg-elevated-10 data-[placeholder]:text-tertiary"

export const selectPopup = cn(
  overlaySurface,
  glassSurface,
  "min-w-[var(--anchor-width)] origin-[var(--transform-origin)] rounded-mid p-[4px]",
  overlayTransition
)

export const selectItem =
  "flex min-h-[38px] cursor-pointer select-none items-center justify-between gap-[12px] rounded-[8px] px-[12px] text-[16px] leading-[122%] outline-none data-[highlighted]:bg-elevated-10 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"

export const selectItemIndicator =
  "inline-flex flex-none items-center justify-center [&_svg]:size-[16px] [&_svg]:[stroke-width:1.8px]"

export const selectGroupLabel = "px-[12px] py-[6px] text-[13px] font-medium leading-[122%] text-tertiary"
