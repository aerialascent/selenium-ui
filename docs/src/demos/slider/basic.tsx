import { Slider } from "selenium-ui"

export default function SliderBasic() {
  return (
    <div className="w-full max-w-sm">
      <Slider defaultValue={40} aria-label="Volume" getThumbAriaLabel={() => "Volume"} />
    </div>
  )
}
