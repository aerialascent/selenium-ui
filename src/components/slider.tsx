import { forwardRef, type ForwardedRef, type ReactElement, type RefAttributes } from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn, cx } from "../lib/cx"
import { fillColors, ringColors, type ThemeColor } from "../lib/colors"
import { ringColorClass, type RingProps } from "../lib/styles/ring"
import { selectionContent } from "../lib/styles/selection"

type SliderValueType = number | readonly number[]

export type SliderProps<Value extends SliderValueType = number> = Omit<
  SliderPrimitive.Root.Props<Value>,
  "orientation"
> & {
  getThumbAriaLabel?: (index: number) => string
  color?: ThemeColor
} & RingProps

export type SliderValueProps = SliderPrimitive.Value.Props

const sliderRoot = "relative flex w-full touch-none select-none items-center"

const sliderControl =
  "flex h-[28px] w-full cursor-pointer items-center data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"

const sliderTrack = "relative h-2 w-full select-none rounded-full bg-elevated-10"

const sliderThumb =
  "size-[22px] select-none rounded-full bg-sl-white ring-2 transition-transform duration-200 has-[:focus-visible]:shadow-[0_0_0_6px_color-mix(in_srgb,var(--sl-ring,var(--sl-accent))_35%,transparent)] data-[dragging]:scale-[0.97]"

function SliderInner<Value extends SliderValueType = number>(
  {
    className,
    children,
    getThumbAriaLabel,
    color = "primary",
    ringColor,
    value,
    defaultValue,
    thumbAlignment = "edge",
    ...rest
  }: SliderProps<Value>,
  ref: ForwardedRef<HTMLDivElement>
) {
  const current = value ?? defaultValue
  const thumbCount = Array.isArray(current) ? current.length : 1
  const thumbs = Array.from({ length: thumbCount }, (_, index) => index)

  return (
    <SliderPrimitive.Root<Value>
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      thumbAlignment={thumbAlignment}
      className={cx([sliderRoot, ringColorClass(ringColor)], className)}
      {...rest}
    >
      <SliderPrimitive.Control className={sliderControl}>
        <SliderPrimitive.Track className={sliderTrack}>
          <SliderPrimitive.Indicator className={cn("rounded-full", fillColors[color])} />
          {thumbs.map((index) => (
            <SliderPrimitive.Thumb
              key={index}
              index={thumbCount > 1 ? index : undefined}
              getAriaLabel={getThumbAriaLabel}
              className={cn(sliderThumb, ringColors[color])}
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
      {children}
    </SliderPrimitive.Root>
  )
}

export const Slider = forwardRef(SliderInner) as <Value extends SliderValueType = number>(
  props: SliderProps<Value> & RefAttributes<HTMLDivElement>
) => ReactElement

export const SliderValue = forwardRef<HTMLOutputElement, SliderValueProps>(function SliderValue(
  { className, ...rest },
  ref
) {
  return <SliderPrimitive.Value ref={ref} className={cx(selectionContent, className)} {...rest} />
})
