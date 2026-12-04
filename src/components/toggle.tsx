import { forwardRef, type ReactNode } from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn, cx } from "../lib/cx"
import { checkedThumbColors, checkedTrackColors, type ThemeColor } from "../lib/colors"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { buttonStyles } from "../lib/styles/button"

type ToggleContentProps =
  | { children: ReactNode; name?: never; desc?: never }
  | { children?: never; name: string; desc?: string }

export type ToggleProps = Omit<
  SwitchPrimitive.Root.Props,
  "children" | "name" | "onChange" | "onCheckedChange" | "render" | "nativeButton" | "color"
> & {
  color?: ThemeColor
  onChange?: (checked: boolean) => void
} & RingProps &
  ToggleContentProps

export const Toggle = forwardRef<HTMLElement, ToggleProps>(function Toggle(
  { name, desc, children, onChange, color = "primary", ringColor, className, ...rest },
  ref
) {
  return (
    <SwitchPrimitive.Root
      ref={ref}
      nativeButton
      render={<button type="button" />}
      className={cx(["sl-button group", buttonStyles, ringColorClass(ringColor)], className)}
      data-card=""
      onCheckedChange={(checked) => onChange?.(checked)}
      {...rest}
    >
      <div className="flex w-full flex-col gap-1 overflow-hidden">
        {children ?? (
          <>
            {name && <h4>{name}</h4>}
            {desc && <p>{desc}</p>}
          </>
        )}
      </div>
      <div
        className={cn(
          "h-7 w-12 min-w-12 rounded-[50px] bg-elevated-30 transition-[background-color,opacity] duration-[250ms,200ms]",
          checkedTrackColors[color]
        )}
        aria-hidden="true"
      >
        <SwitchPrimitive.Thumb
          className={cn(
            "m-[3px] block size-[22px] rounded-[50px] bg-sl-white transition-[translate,background-color] duration-150 will-change-[translate] data-[checked]:translate-x-[20px]",
            checkedThumbColors[color]
          )}
        />
      </div>
    </SwitchPrimitive.Root>
  )
})
