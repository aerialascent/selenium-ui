import { ToggleButton, ToggleButtonGroup } from "selenium-ui"

export default function ToggleButtonGroupVertical() {
  return (
    <ToggleButtonGroup orientation="vertical" defaultValue={["middle"]} aria-label="Position">
      <ToggleButton value="top">Top</ToggleButton>
      <ToggleButton value="middle">Middle</ToggleButton>
      <ToggleButton value="bottom">Bottom</ToggleButton>
    </ToggleButtonGroup>
  )
}
