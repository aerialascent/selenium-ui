import { Switch } from "selenium-ui"

export default function SwitchStates() {
  return (
    <div className="flex flex-col gap-3">
      <Switch>Off by default</Switch>
      <Switch defaultChecked>On by default</Switch>
      <Switch disabled>Disabled</Switch>
      <Switch disabled defaultChecked>
        Disabled on
      </Switch>
    </div>
  )
}
