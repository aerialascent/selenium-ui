import { Input } from "selenium-ui"

export default function InputDisabled() {
  return (
    <div className="w-full max-w-sm">
      <Input disabled aria-label="Disabled" placeholder="Disabled input" />
    </div>
  )
}
