import { cn } from "../cx"
import { focusRingWithin } from "./ring"

export const fieldBox = cn(
  "inline-flex items-center rounded-[12px] bg-elevated-7 text-primary transition-[background-color,outline-color,box-shadow] duration-200 hover:bg-elevated-10 focus-within:bg-elevated-10 data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 not-data-[invalid]:not-has-[[data-invalid]]:focus-within:outline-hidden",
  focusRingWithin
)

export const fieldSizing =
  "[--input-font-size:16px] [--input-icon-size:18px] [--input-line-height:122%] min-h-[46px] data-[small]:[--input-font-size:14px] data-[small]:[--input-icon-size:16px] data-[small]:[--input-line-height:120%] data-[small]:min-h-[38px]"

export const fieldInset = "px-[16px] py-[13px] data-[small]:py-[10px]"

export const fieldInvalid =
  "data-[invalid]:outline-solid data-[invalid]:outline-2 data-[invalid]:outline-danger data-[invalid]:outline-offset-[-1px]"

export const fieldInvalidWithin =
  "has-[[data-invalid]]:outline-solid has-[[data-invalid]]:outline-2 has-[[data-invalid]]:outline-danger has-[[data-invalid]]:outline-offset-[-1px]"

export const fieldControlText =
  "min-w-0 appearance-none border-none font-medium [font-family:inherit] [letter-spacing:inherit] text-[length:var(--input-font-size)] leading-[var(--input-line-height)] placeholder:select-none placeholder:font-medium placeholder:text-tertiary"

export const fieldControlReset = cn(
  "m-0 w-full bg-transparent p-0 text-inherit outline-none [&[type=number]]:[appearance:textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none",
  fieldControlText
)

export const fieldLabel = cn(
  "sl-input-field group/field w-full cursor-text",
  fieldBox,
  fieldSizing,
  fieldInset,
  fieldInvalidWithin
)

export const fieldAccessory =
  "inline-flex flex-none items-center justify-center leading-none text-tertiary group-focus-within/field:text-primary [&_svg]:size-[var(--input-icon-size)] [&_svg]:[stroke-width:1.8px]"
