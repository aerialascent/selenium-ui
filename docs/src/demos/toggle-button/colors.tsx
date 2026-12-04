import { ToggleButton } from "selenium-ui"

export default function ToggleButtonColors() {
  return (
    <>
      <ToggleButton defaultPressed color="primary">primary</ToggleButton>
      <ToggleButton defaultPressed color="secondary">secondary</ToggleButton>
      <ToggleButton defaultPressed color="success">success</ToggleButton>
      <ToggleButton defaultPressed color="warning">warning</ToggleButton>
      <ToggleButton defaultPressed color="danger">danger</ToggleButton>
    </>
  )
}
