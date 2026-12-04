import { Checkbox, CheckboxGroup } from "selenium-ui"

export default function CheckboxGroupColor() {
  return (
    <CheckboxGroup color="success" defaultValue={["a", "b"]} aria-label="Success group">
      <Checkbox value="a">Inherits success</Checkbox>
      <Checkbox value="b">Also success</Checkbox>
      <Checkbox value="c" color="danger" defaultChecked>
        Own color wins
      </Checkbox>
    </CheckboxGroup>
  )
}
