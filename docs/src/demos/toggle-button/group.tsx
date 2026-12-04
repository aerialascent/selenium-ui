import { ToggleButton, ToggleButtonGroup } from "selenium-ui"

export default function ToggleButtonGroupDemo() {
  return (
    <ToggleButtonGroup defaultValue={["week"]} aria-label="Range">
      <ToggleButton value="day">Day</ToggleButton>
      <ToggleButton value="week">Week</ToggleButton>
      <ToggleButton value="month">Month</ToggleButton>
      <ToggleButton value="year" disabled>
        Year
      </ToggleButton>
    </ToggleButtonGroup>
  )
}
