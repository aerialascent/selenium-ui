import { Slider } from "selenium-ui"

export default function SliderSteps() {
  return (
    <div className="w-full max-w-sm">
      <Slider defaultValue={50} min={0} max={100} step={25} aria-label="Quality" getThumbAriaLabel={() => "Quality"} />
    </div>
  )
}
