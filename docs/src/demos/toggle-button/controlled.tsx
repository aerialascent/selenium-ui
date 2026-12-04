import { useState } from "react"
import { ToggleButton } from "selenium-ui"

export default function ToggleButtonControlled() {
  const [pressed, setPressed] = useState(false)

  return (
    <ToggleButton pressed={pressed} onPressedChange={setPressed}>
      {pressed ? "Subscribed" : "Subscribe"}
    </ToggleButton>
  )
}
