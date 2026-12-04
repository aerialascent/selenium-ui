import { Button, Switch, Badge, Input } from "selenium-ui"

const themes = [
  { name: "Default", style: {} },
  {
    name: "Forest",
    style: {
      "--selenium-foreground": "#10321f",
      "--selenium-background": "#f6fdf8",
      "--selenium-accent": "#1f8a4c",
    },
  },
  {
    name: "Night",
    style: {
      "--selenium-foreground": "#f0e8ff",
      "--selenium-background": "#1a1030",
      "--selenium-accent": "#a06bff",
      "--selenium-danger": "#ff6b81",
    },
  },
] as const

export default function ThemingLocal() {
  return (
    <div className="flex w-full flex-wrap justify-center gap-4">
      {themes.map(({ name, style }) => (
        <div
          key={name}
          className="sl-theme flex w-56 flex-col gap-3 rounded-card p-4"
          style={{ ...style, background: "var(--sl-background)", color: "var(--sl-foreground)" } as React.CSSProperties}
        >
          <Badge>{name}</Badge>
          <Input aria-label={`${name} input`} placeholder="Type here" />
          <Switch defaultChecked color="primary">Enabled</Switch>
          <Button primary>Continue</Button>
        </div>
      ))}
    </div>
  )
}
