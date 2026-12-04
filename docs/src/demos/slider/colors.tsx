import { Slider, type ThemeColor } from "selenium-ui"

const colors: ThemeColor[] = ["primary", "secondary", "success", "warning", "danger"]

export default function SliderColors() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {colors.map((color) => (
        <Slider key={color} color={color} defaultValue={40} aria-label={color} getThumbAriaLabel={() => color} />
      ))}
    </div>
  )
}
