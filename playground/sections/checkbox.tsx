import { useState } from "react"
import { Checkbox, CheckboxGroup, Text } from "selenium-ui"
import { ColorGrid, Example } from "../ui"

export function CheckboxSection() {
  const [checked, setChecked] = useState(true)
  const [toppings, setToppings] = useState<string[]>(["cheese"])

  return (
    <>
      <Example label="checkbox">
        <Checkbox checked={checked} onCheckedChange={setChecked}>
          Controlled
        </Checkbox>
        <Checkbox defaultChecked>Uncontrolled</Checkbox>
        <Checkbox aria-label="Empty checkbox" />
        <Checkbox disabled>Disabled</Checkbox>
        <Checkbox disabled defaultChecked>
          Disabled checked
        </Checkbox>
      </Example>
      <Example label="group">
        <CheckboxGroup defaultValue={["b"]} aria-label="Uncontrolled">
          <Checkbox value="a">Apple</Checkbox>
          <Checkbox value="b">Banana</Checkbox>
          <Checkbox value="c" disabled>
            Cherry (disabled)
          </Checkbox>
        </CheckboxGroup>
        <CheckboxGroup value={toppings} onValueChange={setToppings} aria-label="Controlled">
          <Checkbox value="cheese">Cheese</Checkbox>
          <Checkbox value="olives">Olives</Checkbox>
          <Checkbox value="peppers">Peppers</Checkbox>
          <Text>Selected: {toppings.join(", ") || "none"}</Text>
        </CheckboxGroup>
        <CheckboxGroup disabled defaultValue={["a"]} aria-label="Disabled">
          <Checkbox value="a">Disabled A</Checkbox>
          <Checkbox value="b">Disabled B</Checkbox>
        </CheckboxGroup>
      </Example>
      <Example label="colors">
        <ColorGrid>
          {(color) => (
            <Checkbox color={color} defaultChecked>
              Checked
            </Checkbox>
          )}
        </ColorGrid>
      </Example>
      <Example label="group colors">
        <ColorGrid>
          {(color) => (
            <CheckboxGroup color={color} defaultValue={["a"]} aria-label={color}>
              <Checkbox value="a">Checked</Checkbox>
              <Checkbox value="b">Other</Checkbox>
            </CheckboxGroup>
          )}
        </ColorGrid>
      </Example>
    </>
  )
}
