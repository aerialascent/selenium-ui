import { useState } from "react"
import { Toggle } from "selenium-ui"

export default function ToggleControlled() {
  const [on, setOn] = useState(false)

  return (
    <div className="w-full max-w-sm">
      <Toggle name="Bluetooth" desc={on ? "Discoverable" : "Off"} checked={on} onChange={setOn} />
    </div>
  )
}
