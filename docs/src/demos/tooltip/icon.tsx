import { Button, IconSettings, Tooltip } from "selenium-ui"

export default function TooltipIcon() {
  return (
    <Tooltip
      anchor={
        <Button circle aria-label="Settings">
          <IconSettings />
        </Button>
      }
      content="Settings"
    />
  )
}
