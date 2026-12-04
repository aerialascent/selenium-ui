import { Input } from "selenium-ui"

export default function InputSmall() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input aria-label="Default" placeholder="Default size" />
      <Input small aria-label="Small" placeholder="Small" />
    </div>
  )
}
