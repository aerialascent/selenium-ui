import { ToggleButton } from "selenium-ui"

export default function ToggleButtonStates() {
  return (
    <>
      <ToggleButton defaultPressed>Pressed</ToggleButton>
      <ToggleButton disabled>Disabled</ToggleButton>
      <ToggleButton disabled defaultPressed>
        Disabled pressed
      </ToggleButton>
    </>
  )
}
