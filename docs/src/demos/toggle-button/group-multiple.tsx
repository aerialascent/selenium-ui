import { useState } from "react"
import { Text, ToggleButton, ToggleButtonGroup } from "selenium-ui"

export default function ToggleButtonGroupMultiple() {
  const [value, setValue] = useState<string[]>(["bold"])

  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleButtonGroup multiple color="primary" value={value} onValueChange={setValue} aria-label="Formatting">
        <ToggleButton value="bold">Bold</ToggleButton>
        <ToggleButton value="italic">Italic</ToggleButton>
        <ToggleButton value="underline">Underline</ToggleButton>
      </ToggleButtonGroup>
      <Text>{value.join(", ") || "none"}</Text>
    </div>
  )
}
