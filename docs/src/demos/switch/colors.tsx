import { Switch } from "selenium-ui"

export default function SwitchColors() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Switch color="default" defaultChecked>default</Switch>
      <Switch color="primary" defaultChecked>primary</Switch>
      <Switch color="secondary" defaultChecked>secondary</Switch>
      <Switch color="success" defaultChecked>success</Switch>
      <Switch color="warning" defaultChecked>warning</Switch>
      <Switch color="danger" defaultChecked>danger</Switch>
    </div>
  )
}
