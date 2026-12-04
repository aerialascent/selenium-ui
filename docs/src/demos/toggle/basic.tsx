import { Toggle } from "selenium-ui"

export default function ToggleBasic() {
  return (
    <div className="w-full max-w-sm">
      <Toggle name="Wi-Fi" desc="Connect to nearby networks" defaultChecked />
    </div>
  )
}
