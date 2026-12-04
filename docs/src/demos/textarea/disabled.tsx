import { Textarea } from "selenium-ui"

export default function TextareaDisabled() {
  return (
    <div className="w-full max-w-sm">
      <Textarea disabled defaultValue="You can't edit this." aria-label="Disabled" />
    </div>
  )
}
