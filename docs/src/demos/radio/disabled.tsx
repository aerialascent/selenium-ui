import { Radio, RadioGroup } from "selenium-ui"

export default function RadioDisabled() {
  return (
    <div className="flex flex-wrap gap-8">
      <RadioGroup defaultValue="a" aria-label="One option disabled">
        <Radio value="a">Available</Radio>
        <Radio value="b" disabled>
          Unavailable
        </Radio>
      </RadioGroup>
      <RadioGroup disabled defaultValue="a" aria-label="Whole group disabled">
        <Radio value="a">Disabled A</Radio>
        <Radio value="b">Disabled B</Radio>
      </RadioGroup>
    </div>
  )
}
