import { Button } from "selenium-ui"

export default function RingInherit() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2 [--sl-ring:var(--sl-success)]">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </div>
      <p className="text-sm opacity-70">Tab through: every button inherits the success ring.</p>
    </div>
  )
}
