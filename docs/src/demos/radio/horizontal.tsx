import { Radio, RadioGroup } from "selenium-ui"

export default function RadioHorizontal() {
  return (
    <RadioGroup orientation="horizontal" defaultValue="two" aria-label="Number">
      <Radio value="one">One</Radio>
      <Radio value="two">Two</Radio>
      <Radio value="three">Three</Radio>
    </RadioGroup>
  )
}
