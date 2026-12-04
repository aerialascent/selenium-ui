import { useState } from "react"
import { Input } from "selenium-ui"

export default function InputControlled() {
  const [value, setValue] = useState("")

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Input
        aria-label="Username"
        placeholder="Username"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <span className="text-[14px] text-tertiary">Value: {value || "—"}</span>
    </div>
  )
}
