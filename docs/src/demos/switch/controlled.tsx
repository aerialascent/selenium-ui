import { useState } from "react"
import { Switch } from "selenium-ui"

export default function SwitchControlled() {
  const [checked, setChecked] = useState(true)

  return (
    <Switch checked={checked} onCheckedChange={setChecked}>
      Notifications are {checked ? "on" : "off"}
    </Switch>
  )
}
