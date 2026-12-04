import { IconArrowRight, IconChevronDown, Input } from "selenium-ui"

export default function InputAccessories() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input type="email" aria-label="Email" placeholder="Email address" leading={<IconArrowRight />} />
      <Input aria-label="Shortcut" placeholder="Pick a shortcut" trailing={<IconChevronDown />} />
    </div>
  )
}
