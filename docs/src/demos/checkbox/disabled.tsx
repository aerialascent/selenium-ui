import { Checkbox } from "selenium-ui"

export default function CheckboxDisabled() {
  return (
    <div className="flex flex-col items-start gap-3">
      <Checkbox disabled>Disabled</Checkbox>
      <Checkbox disabled defaultChecked>
        Disabled checked
      </Checkbox>
    </div>
  )
}
