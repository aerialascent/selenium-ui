import { Toggle } from "selenium-ui"

export default function ToggleColors() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Toggle name="Secondary" color="secondary" defaultChecked />
      <Toggle name="Success" color="success" defaultChecked />
      <Toggle name="Danger" color="danger" defaultChecked />
    </div>
  )
}
