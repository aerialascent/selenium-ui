import { Toolbar, ToolbarButton, ToolbarSeparator } from "selenium-ui"

export default function ToolbarVertical() {
  return (
    <Toolbar orientation="vertical" aria-label="Actions">
      <ToolbarButton>Cut</ToolbarButton>
      <ToolbarButton>Copy</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton>Paste</ToolbarButton>
    </Toolbar>
  )
}
