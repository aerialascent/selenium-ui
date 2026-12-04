import { useState } from "react"
import { Switch } from "selenium-ui"
import { ColorGrid, Example } from "../ui"

export function SwitchSection() {
  const [on, setOn] = useState(true)

  return (
    <>
      <Example label="states">
        <Switch checked={on} onCheckedChange={setOn}>
          Controlled ({on ? "on" : "off"})
        </Switch>
        <Switch defaultChecked>Uncontrolled on</Switch>
        <Switch>Off</Switch>
        <Switch disabled>Disabled</Switch>
        <Switch disabled defaultChecked>
          Disabled on
        </Switch>
        <Switch aria-label="No visible label" />
      </Example>
      <Example label="colors">
        <ColorGrid min="md">{(color) => <Switch color={color} defaultChecked>{color}</Switch>}</ColorGrid>
      </Example>
    </>
  )
}
