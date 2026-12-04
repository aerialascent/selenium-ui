import { Button, Tooltip } from "selenium-ui"

export default function TooltipRich() {
  return (
    <Tooltip
      anchor={<Button transparent>Shortcut</Button>}
      content={
        <span>
          Open search with <kbd>⌘</kbd> <kbd>K</kbd>
        </span>
      }
    />
  )
}
