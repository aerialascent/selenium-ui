import { Slider, SliderValue } from "selenium-ui"

export default function SliderWithValue() {
  return (
    <div className="w-full max-w-sm">
      <Slider defaultValue={[10, 90]} aria-label="Range" className="items-center gap-3">
        <SliderValue className="order-first w-20" />
      </Slider>
    </div>
  )
}
