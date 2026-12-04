import { Button, Checkbox, Input } from "selenium-ui"

const backdrop =
  "bg-[radial-gradient(circle_at_20%_30%,#ff7a9c,transparent_45%),radial-gradient(circle_at_80%_70%,#4de0c0,transparent_45%),linear-gradient(120deg,#7a8cff,#a06bff)]"

export default function GlassChildren() {
  return (
    <div className={`flex w-full flex-col gap-4 rounded-card p-6 sm:flex-row ${backdrop}`}>
      <div className="flex flex-1 flex-col gap-3">
        <p className="text-[13px] font-medium text-white/90">Default</p>
        <Input aria-label="Name" placeholder="Name" />
        <Button>Continue</Button>
        <Checkbox>Remember me</Checkbox>
      </div>
      <div className="sl-glass-children flex flex-1 flex-col gap-3">
        <p className="text-[13px] font-medium text-white/90">With sl-glass-children</p>
        <Input aria-label="Name" placeholder="Name" />
        <Button>Continue</Button>
        <Checkbox>Remember me</Checkbox>
      </div>
    </div>
  )
}
