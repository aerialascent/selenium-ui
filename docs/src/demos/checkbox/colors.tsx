import { Checkbox } from "selenium-ui"

export default function CheckboxColors() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <Checkbox color="primary" defaultChecked>Primary</Checkbox>
      <Checkbox color="secondary" defaultChecked>Secondary</Checkbox>
      <Checkbox color="success" defaultChecked>Success</Checkbox>
      <Checkbox color="warning" defaultChecked>Warning</Checkbox>
      <Checkbox color="danger" defaultChecked>Danger</Checkbox>
      <Checkbox color="default" defaultChecked>Default</Checkbox>
    </div>
  )
}
