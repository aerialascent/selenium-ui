import { useState } from "react"
import { Slider } from "selenium-ui"

const label = (index: number) => (index === 0 ? "Minimum price" : "Maximum price")

export default function SliderRange() {
  const [range, setRange] = useState<number[]>([20, 70])

  return (
    <div className="flex w-full max-w-sm items-center gap-4">
      <Slider value={range} onValueChange={setRange} aria-label="Price" getThumbAriaLabel={label} />
      <span className="w-16 text-right text-[15px] tabular-nums">{range.join("–")}</span>
    </div>
  )
}
