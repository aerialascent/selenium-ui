import { useState } from "react"
import {
  IconArrowDown,
  IconArrowUp,
  IconCheck,
  IconDownload,
  IconLink,
  Text,
  ToggleButton,
  ToggleButtonGroup,
} from "selenium-ui"
import { ColorGrid, Example, Row } from "../ui"

export function ToggleButtonSection() {
  const [pressed, setPressed] = useState(false)
  const [direction, setDirection] = useState<string[]>(["left"])
  const [actions, setActions] = useState<string[]>(["bold"])

  return (
    <>
      <Example label="toggle button">
        <ToggleButton>Text</ToggleButton>
        <ToggleButton defaultPressed>Pressed</ToggleButton>
        <ToggleButton>
          <IconDownload />
          With icon
        </ToggleButton>
        <ToggleButton circle aria-label="Link">
          <IconLink />
        </ToggleButton>
        <ToggleButton circle defaultPressed aria-label="Checked">
          <IconCheck />
        </ToggleButton>
        <ToggleButton disabled>Disabled</ToggleButton>
        <ToggleButton disabled defaultPressed>
          Disabled pressed
        </ToggleButton>
        <ToggleButton disabled circle aria-label="Disabled circle">
          <IconLink />
        </ToggleButton>
      </Example>
      <Example label="controlled">
        <ToggleButton pressed={pressed} onPressedChange={setPressed}>
          Controlled: {pressed ? "on" : "off"}
        </ToggleButton>
        <ToggleButton pressed={pressed} onPressedChange={setPressed}>
          <IconDownload />
          Mirrors the first
        </ToggleButton>
      </Example>
      <Example label="group">
        <ToggleButtonGroup defaultValue={["day"]} aria-label="Single">
          <ToggleButton value="day">Day</ToggleButton>
          <ToggleButton value="week">Week</ToggleButton>
          <ToggleButton value="month">Month</ToggleButton>
          <ToggleButton value="year" disabled>
            Year
          </ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup multiple defaultValue={["a", "c"]} aria-label="Multiple">
          <ToggleButton value="a">Alpha</ToggleButton>
          <ToggleButton value="b">Beta</ToggleButton>
          <ToggleButton value="c">Gamma</ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup disabled defaultValue={["a"]} aria-label="Disabled">
          <ToggleButton value="a">One</ToggleButton>
          <ToggleButton value="b">Two</ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup orientation="vertical" defaultValue={["x"]} aria-label="Vertical">
          <ToggleButton value="x">Top</ToggleButton>
          <ToggleButton value="y">Middle</ToggleButton>
          <ToggleButton value="z">Bottom</ToggleButton>
        </ToggleButtonGroup>
      </Example>
      <Example label="controlled group">
        <ToggleButtonGroup value={direction} onValueChange={setDirection} aria-label="Controlled">
          <ToggleButton value="left">
            <IconArrowUp />
            Up
          </ToggleButton>
          <ToggleButton value="center">
            <IconArrowDown />
            Down
          </ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup multiple value={actions} onValueChange={setActions} aria-label="Icons">
          <ToggleButton circle value="bold" aria-label="Link">
            <IconLink />
          </ToggleButton>
          <ToggleButton circle value="italic" aria-label="Download">
            <IconDownload />
          </ToggleButton>
          <ToggleButton circle value="underline" aria-label="Check">
            <IconCheck />
          </ToggleButton>
        </ToggleButtonGroup>
        <Text>
          {direction.join(", ") || "none"} / {actions.join(", ") || "none"}
        </Text>
      </Example>
      <Example label="colors">
        <ColorGrid>
          {(color) => (
            <Row>
              <ToggleButton color={color} defaultPressed>
                On
              </ToggleButton>
              <ToggleButtonGroup color={color} defaultValue={["a"]} aria-label={color}>
                <ToggleButton value="a">A</ToggleButton>
                <ToggleButton value="b">B</ToggleButton>
              </ToggleButtonGroup>
            </Row>
          )}
        </ColorGrid>
      </Example>
    </>
  )
}
