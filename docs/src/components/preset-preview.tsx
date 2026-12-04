import type { CSSProperties } from "react"
import { Badge, Button, Input, Switch } from "selenium-ui"
import { modeTuning, presetCss, presets, type PresetColors } from "../lib/presets"
import { CodeBlock } from "./code-block"

function Sample({ label, colors, mode }: { label: string; colors: PresetColors; mode: "light" | "dark" }) {
  const style: Record<string, string> = {
    ...modeTuning[mode],
    "--selenium-foreground": colors.foreground,
    "--selenium-background": colors.background,
    "--selenium-surface": colors.surface ?? colors.background,
    "--selenium-accent": colors.accent,
    "--selenium-danger": colors.danger,
    "--selenium-success": colors.success,
    "--selenium-warning": colors.warning,
    background: "var(--sl-background)",
    color: "var(--sl-foreground)",
  }

  return (
    <div
      className="sl-theme flex min-w-0 flex-1 flex-col gap-3 rounded-card border-[1.5px] border-[color-mix(in_srgb,var(--sl-foreground)_12%,transparent)] p-4"
      style={style as CSSProperties}
    >
      <span className="text-[12px] tracking-wide text-[var(--sl-tertiary)] uppercase">{label}</span>
      <Input aria-label={`${label} sample input`} placeholder="Type here" />
      <div className="flex flex-wrap gap-2">
        <Button primary>Primary</Button>
        <Button>Default</Button>
      </div>
      <Switch defaultChecked color="primary">
        Notifications
      </Switch>
      <div className="flex flex-wrap gap-1.5">
        <Badge color="danger">danger</Badge>
        <Badge color="success">success</Badge>
        <Badge color="warning">warning</Badge>
      </div>
    </div>
  )
}

/** Live samples (light and dark where the preset has both) plus its copy-paste CSS. */
export function PresetPreview({ id }: { id: string }) {
  const preset = presets.find((candidate) => candidate.id === id)
  if (!preset) return <p className="text-danger">Unknown preset “{id}”.</p>

  return (
    <div className="my-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        {preset.light ? <Sample label="Light" colors={preset.light} mode="light" /> : null}
        {preset.dark ? <Sample label="Dark" colors={preset.dark} mode="dark" /> : null}
      </div>
      <CodeBlock code={presetCss(preset)} lang="css" title={`${preset.id}.css`} />
    </div>
  )
}
