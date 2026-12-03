import { useState } from "react"
import { Text, Toggle } from "selenium-ui"
import { ColorGrid, Example, Stack } from "../ui"

export function ToggleSection() {
  const [zen, setZen] = useState(true)
  const [offByDefault, setOffByDefault] = useState(false)

  return (
    <>
      <Example label="states" column>
        <Stack className="max-w-xl">
          <Toggle
            checked={zen}
            onChange={setZen}
            name="Zen mode (controlled)"
            desc="Hide toolbar and tab strip until hovering near their edges"
          />
          <Toggle checked={offByDefault} onChange={setOffByDefault} name="Controlled, off by default" />
          <Toggle
            defaultChecked
            name="Uncontrolled on"
            desc="Shows a toast notification when you copy content"
          />
          <Toggle name="Use ⌘+S to toggle vertical tabs in Vertical layout, and even more text to make it wrap to next line" />
          <Toggle disabled={zen} name="Disabled, managed by Zen mode" desc="With a description" />
          <Toggle>
            <Text variant="subheading">Custom children</Text>
          </Toggle>
        </Stack>
      </Example>
      <Example label="colors">
        <ColorGrid min="lg">{(color) => <Toggle color={color} name="Enabled" defaultChecked />}</ColorGrid>
      </Example>
    </>
  )
}
