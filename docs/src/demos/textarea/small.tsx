import { Textarea } from "selenium-ui"

export default function TextareaSmall() {
  return (
    <div className="w-full max-w-sm">
      <Textarea small rows={2} placeholder="Small, two rows" aria-label="Note" />
    </div>
  )
}
