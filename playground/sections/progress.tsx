import { useState } from "react"
import { Button, Progress } from "selenium-ui"
import { ColorGrid, Example, Labeled, Row, Stack } from "../ui"

export function ProgressSection() {
  const [value, setValue] = useState(40)

  return (
    <>
      <Example label="values" column>
        <Stack className="max-w-md gap-4">
          <Labeled label="empty">
            <Progress label="Empty" value={0} />
          </Labeled>
          <Labeled label="value">
            <Progress label="Value" value={value} />
          </Labeled>
          <Labeled label="complete">
            <Progress label="Complete" value={100} />
          </Labeled>
          <Labeled label="custom range">
            <Progress label="Custom range" value={5} min={0} max={10} />
          </Labeled>
          <Labeled label="indeterminate">
            <Progress label="Indeterminate" value={null} />
          </Labeled>
          <Row>
            <Button onClick={() => setValue((current) => Math.max(0, current - 10))}>-10</Button>
            <Button onClick={() => setValue((current) => Math.min(100, current + 10))}>+10</Button>
          </Row>
        </Stack>
      </Example>
      <Example label="colors">
        <ColorGrid min="lg">{(color) => <Progress color={color} label={color} value={60} />}</ColorGrid>
      </Example>
    </>
  )
}
