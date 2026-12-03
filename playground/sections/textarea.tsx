import { Textarea } from "selenium-ui"
import { Example, Stack } from "../ui"

export function TextareaSection() {
  return (
    <Example column>
      <Stack className="max-w-xl">
        <Textarea placeholder="Resizable textarea" aria-label="Resizable textarea" />
        <Textarea small rows={2} placeholder="Small, two rows" aria-label="Small textarea" width="min(320px,100%)" />
        <Textarea autosize rows={2} placeholder="Autosizing textarea" aria-label="Autosizing textarea" />
        <Textarea disabled defaultValue="Disabled" aria-label="Disabled textarea" />
      </Stack>
    </Example>
  )
}
