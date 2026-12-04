import { useState } from "react"
import { Text, Textarea } from "selenium-ui"

export default function TextareaControlled() {
  const [value, setValue] = useState("")

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        maxLength={140}
        placeholder="Up to 140 characters"
        aria-label="Bio"
      />
      <Text>{value.length} / 140</Text>
    </div>
  )
}
