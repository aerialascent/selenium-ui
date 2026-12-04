import { useState } from "react"
import { Dropdown } from "selenium-ui"

const channels = [
  { value: "stable", label: "Stable channel" },
  { value: "beta", label: "Beta channel" },
  { value: "alpha", label: "Alpha channel" },
]

export default function DropdownControlled() {
  const [channel, setChannel] = useState("stable")

  return (
    <div className="flex flex-col items-center gap-3">
      <Dropdown aria-label="Release channel" width="220px" value={channel} onValueChange={setChannel} options={channels} />
      <p className="text-[14px] text-secondary">Selected: {channel}</p>
    </div>
  )
}
