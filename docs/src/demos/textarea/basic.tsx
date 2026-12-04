import { Textarea } from "selenium-ui"

export default function TextareaBasic() {
  return (
    <div className="w-full max-w-sm">
      <Textarea placeholder="Write a message…" aria-label="Message" />
    </div>
  )
}
