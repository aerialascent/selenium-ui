import { Checkbox, CheckboxGroup } from "selenium-ui"

export default function CheckboxGroupDemo() {
  return (
    <CheckboxGroup defaultValue={["banana"]} aria-label="Fruits">
      <Checkbox value="apple">Apple</Checkbox>
      <Checkbox value="banana">Banana</Checkbox>
      <Checkbox value="cherry" disabled>
        Cherry (disabled)
      </Checkbox>
    </CheckboxGroup>
  )
}
