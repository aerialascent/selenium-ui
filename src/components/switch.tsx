import { forwardRef, useContext, type ReactNode } from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn, cx } from "../lib/cx"
import { checkedThumbColors, checkedTrackColors, type ThemeColor } from "../lib/colors"
import { GroupColorContext } from "../lib/group-color"
import { focusRing, ringColorClass, type RingProps } from "../lib/styles/ring"
import { selectionContent, selectionLabel } from "../lib/styles/selection"

type SwitchLabelProps =
  | { children: ReactNode; "aria-label"?: string; "aria-labelledby"?: string }
  | { children?: never; "aria-label": string; "aria-labelledby"?: string }
  | { children?: never; "aria-label"?: string; "aria-labelledby": string }

export type SwitchProps = Omit<
  SwitchPrimitive.Root.Props,
  "className" | "children" | "render" | "color"
> & {
  className?: string
  controlClassName?: SwitchPrimitive.Root.Props["className"]
  color?: ThemeColor
} & RingProps &
  SwitchLabelProps

export const Switch = forwardRef<HTMLElement, SwitchProps>(function Switch(
  { className, controlClassName, color, ringColor, children, ...rest },
  ref
) {
  const groupColor = useContext(GroupColorContext)
  const resolved = color ?? groupColor ?? "primary"

  return (
    <label className={cn("sl-switch", selectionLabel, ringColorClass(ringColor), className)}>
      <SwitchPrimitive.Root
        ref={ref}
        className={cx(
          [
            "group flex h-7 w-12 min-w-12 flex-none cursor-[inherit] rounded-[50px] transition-[scale] duration-200 active:scale-[0.97]",
            focusRing,
          ],
          controlClassName
        )}
        {...rest}
      >
        <span
          aria-hidden="true"
          className={cn(
            "size-full rounded-[50px] bg-elevated-30 transition-[background-color] duration-200",
            checkedTrackColors[resolved]
          )}
        >
          <SwitchPrimitive.Thumb
            className={cn(
              "m-[3px] block size-[22px] rounded-[50px] bg-sl-white transition-[translate,background-color] duration-150 will-change-[translate] data-[checked]:translate-x-[20px]",
              checkedThumbColors[resolved]
            )}
          />
        </span>
      </SwitchPrimitive.Root>
      {children ? <span className={selectionContent}>{children}</span> : null}
    </label>
  )
})
