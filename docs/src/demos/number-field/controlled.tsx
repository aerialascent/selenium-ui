import { useState } from "react"
import { NumberField, Text } from "selenium-ui"

export default function NumberFieldControlled() {
  const [value, setValue] = useState<number | null>(3)

  return (
    <div className="flex flex-col items-center gap-2">
      <NumberField value={value} onValueChange={setValue} min={0} aria-label="Guests" width="160px" />
      <Text>Value: {value ?? "empty"}</Text>
    </div>
  )
}
