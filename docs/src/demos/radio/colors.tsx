import { Radio, RadioGroup } from "selenium-ui"

const colors = ["default", "primary", "secondary", "success", "warning", "danger"] as const

export default function RadioColors() {
  return (
    <div className="flex flex-wrap gap-6">
      {colors.map((color) => (
        <RadioGroup key={color} color={color} defaultValue="a" aria-label={color}>
          <Radio value="a">{color}</Radio>
          <Radio value="b">Other</Radio>
        </RadioGroup>
      ))}
    </div>
  )
}
