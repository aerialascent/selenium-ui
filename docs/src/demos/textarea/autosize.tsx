import { Textarea } from "selenium-ui"

export default function TextareaAutosize() {
  return (
    <div className="w-full max-w-sm">
      <Textarea autosize rows={2} placeholder="Type several lines and watch it grow" aria-label="Notes" />
    </div>
  )
}
