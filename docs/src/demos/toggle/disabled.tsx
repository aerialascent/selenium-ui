import { Toggle } from "selenium-ui"

export default function ToggleDisabled() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Toggle name="Disabled" desc="Cannot be changed" disabled />
      <Toggle name="Disabled on" desc="Cannot be changed" disabled defaultChecked />
    </div>
  )
}
