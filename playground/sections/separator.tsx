import { Separator, Text } from "selenium-ui"
import { Example, Row, Stack } from "../ui"

export function SeparatorSection() {
  return (
    <Example column>
      <Stack className="max-w-md">
        <Separator />
        <Row className="h-6">
          <Text>One</Text>
          <Separator orientation="vertical" />
          <Text>Two</Text>
          <Separator orientation="vertical" />
          <Text>Three</Text>
        </Row>
      </Stack>
    </Example>
  )
}
