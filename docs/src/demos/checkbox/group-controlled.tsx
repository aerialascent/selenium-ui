import { useState } from "react"
import { Checkbox, CheckboxGroup, Text } from "selenium-ui"

export default function CheckboxGroupControlled() {
  const [toppings, setToppings] = useState<string[]>(["cheese"])

  return (
    <CheckboxGroup value={toppings} onValueChange={setToppings} aria-label="Toppings">
      <Checkbox value="cheese">Cheese</Checkbox>
      <Checkbox value="olives">Olives</Checkbox>
      <Checkbox value="peppers">Peppers</Checkbox>
      <Text>Selected: {toppings.join(", ") || "none"}</Text>
    </CheckboxGroup>
  )
}
