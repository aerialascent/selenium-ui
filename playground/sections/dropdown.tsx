import { useState } from "react"
import { Dropdown, DropdownItem } from "selenium-ui"
import { Example, Stack } from "../ui"

const browsers = [
  { value: "helium", label: "Helium" },
  { value: "safari", label: "Safari" },
  { value: "firefox", label: "Firefox" },
]

const channels = [
  { value: "stable", label: "Stable channel" },
  { value: "beta", label: "Beta channel" },
  { value: "alpha", label: "Alpha channel" },
]

export function DropdownSection() {
  const [browser, setBrowser] = useState("")
  const [channel, setChannel] = useState("stable")

  return (
    <Example column>
      <Stack className="max-w-xl">
        <Dropdown
          value={browser}
          onValueChange={setBrowser}
          placeholder="Custom width"
          width="min(260px,100%)"
          aria-label="Browser"
          options={browsers}
        />
        <Dropdown value={channel} onValueChange={setChannel} aria-label="Release channel" options={channels} />
        <Dropdown placeholder="Uncontrolled with items" aria-label="Uncontrolled dropdown">
          <DropdownItem value="mac">macOS</DropdownItem>
          <DropdownItem value="linux">Linux</DropdownItem>
          <DropdownItem value="windows" disabled>
            Windows (disabled)
          </DropdownItem>
        </Dropdown>
        <Dropdown placeholder="Placeholder only" aria-label="Placeholder only" />
        <Dropdown placeholder="Disabled dropdown" aria-label="Disabled dropdown" disabled options={[]} />
      </Stack>
    </Example>
  )
}
