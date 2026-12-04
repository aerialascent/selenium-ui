import { Input } from "selenium-ui"

export default function InputRingColor() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input ringColor="success" aria-label="Success" placeholder="Focus me (success)" />
      <Input ringColor="danger" aria-label="Danger" placeholder="Focus me (danger)" />
    </div>
  )
}
