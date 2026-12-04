import { Radio, RadioGroup } from "selenium-ui"

export default function RadioBasic() {
  return (
    <RadioGroup defaultValue="comfortable" aria-label="Density">
      <Radio value="default">Default</Radio>
      <Radio value="comfortable">Comfortable</Radio>
      <Radio value="compact">Compact</Radio>
    </RadioGroup>
  )
}
