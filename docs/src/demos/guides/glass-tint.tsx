import { useState } from "react"
import { Slider, Text } from "selenium-ui"

const backdrop =
  "bg-[radial-gradient(circle_at_20%_30%,#ff7a9c,transparent_45%),radial-gradient(circle_at_80%_70%,#4de0c0,transparent_45%),linear-gradient(120deg,#7a8cff,#a06bff)]"

export default function GlassTint() {
  const [tint, setTint] = useState(30)

  return (
    <div className="flex w-full flex-col gap-4">
      <div className={`rounded-card p-6 ${backdrop}`}>
        {/* `sl-theme` re-resolves --sl-tooltip from the variable set on this element. */}
        <div
          className="sl-theme flex h-24 items-center justify-center rounded-card bg-tooltip/60 text-[15px] font-medium text-primary shadow-tooltip outline outline-[1.5px] -outline-offset-[1.5px] outline-elevated-10 backdrop-blur-[16px]"
          style={{ "--sl-mode-tooltip-accent": `${tint}%` } as React.CSSProperties}
        >
          --sl-mode-tooltip-accent: {tint}%
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Slider value={tint} onValueChange={(value) => setTint(Array.isArray(value) ? value[0]! : value)} aria-label="Tint strength" getThumbAriaLabel={() => "Tint strength"} />
        <Text className="w-10 text-right">{tint}%</Text>
      </div>
    </div>
  )
}
