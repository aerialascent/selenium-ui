import { useState } from "react"
import { Slider } from "selenium-ui"

export default function SliderControlled() {
  const [volume, setVolume] = useState(40)

  return (
    <div className="flex w-full max-w-sm items-center gap-4">
      <Slider value={volume} onValueChange={setVolume} aria-label="Volume" getThumbAriaLabel={() => "Volume"} />
      <span className="w-8 text-right text-[15px] tabular-nums">{volume}</span>
    </div>
  )
}
