import { ToggleButton, ToggleButtonGroup } from "selenium-ui"
import { isThemeMode, themeModes, type Theme } from "../use-theme"

export function ModeToggle({ theme }: { theme: Theme }) {
  return (
    <ToggleButtonGroup
      value={[theme.mode]}
      onValueChange={(value) => {
        const next = value[0]
        if (isThemeMode(next)) theme.setMode(next)
      }}
      aria-label="Color mode"
    >
      {themeModes.map((mode) => (
        <ToggleButton key={mode} value={mode} className="capitalize">
          {mode}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
