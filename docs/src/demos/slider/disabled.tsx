import { Slider } from "selenium-ui"

export default function SliderDisabled() {
  return (
    <div className="w-full max-w-sm">
      <Slider defaultValue={60} disabled aria-label="Disabled" />
    </div>
  )
}
