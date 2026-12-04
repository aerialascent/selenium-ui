import { glassSurface, overlaySurface, overlayTransition } from "./surface"

export const menuPopup = [
  overlaySurface,
  glassSurface,
  overlayTransition,
  "min-w-[180px] max-h-[var(--available-height)] origin-[var(--transform-origin)] overflow-y-auto rounded-mid p-[4px]",
]

export const menuItem =
  "flex min-h-[38px] cursor-pointer select-none items-center gap-[10px] rounded-[8px] px-[12px] text-[16px] leading-[122%] outline-none data-[highlighted]:bg-elevated-10 data-[popup-open]:bg-elevated-10 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 [&_svg]:size-[16px] [&_svg]:flex-none"

export const menuIndicator =
  "ml-auto inline-flex flex-none items-center justify-center [&_svg]:size-[16px] [&_svg]:[stroke-width:1.8px]"
