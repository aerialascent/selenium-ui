import { useState } from "react"
import { Radio, RadioGroup, Text } from "selenium-ui"
import { ColorGrid, Example } from "../ui"

export function RadioSection() {
  const [plan, setPlan] = useState("free")

  return (
    <>
      <Example label="group">
        <RadioGroup defaultValue="b" aria-label="Vertical">
          <Radio value="a">Option A</Radio>
          <Radio value="b">Option B</Radio>
          <Radio value="c" disabled>
            Option C (disabled)
          </Radio>
        </RadioGroup>
        <RadioGroup orientation="horizontal" defaultValue="two" aria-label="Horizontal">
          <Radio value="one">One</Radio>
          <Radio value="two">Two</Radio>
          <Radio value="three">Three</Radio>
        </RadioGroup>
        <RadioGroup value={plan} onValueChange={setPlan} aria-label="Controlled">
          <Radio value="free">Free</Radio>
          <Radio value="pro">Pro</Radio>
          <Radio value="team">Team</Radio>
          <Text>Selected: {plan}</Text>
        </RadioGroup>
        <RadioGroup disabled defaultValue="a" aria-label="Disabled">
          <Radio value="a">Disabled A</Radio>
          <Radio value="b">Disabled B</Radio>
        </RadioGroup>
      </Example>
      <Example label="colors">
        <ColorGrid>
          {(color) => (
            <RadioGroup color={color} defaultValue="a" aria-label={color}>
              <Radio value="a">Selected</Radio>
              <Radio value="b">Other</Radio>
            </RadioGroup>
          )}
        </ColorGrid>
      </Example>
    </>
  )
}
