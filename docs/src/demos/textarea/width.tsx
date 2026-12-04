import { Textarea } from "selenium-ui"

export default function TextareaWidth() {
  return <Textarea width="280px" rows={4} placeholder="Fixed 280px wide" aria-label="Fixed width" />
}
