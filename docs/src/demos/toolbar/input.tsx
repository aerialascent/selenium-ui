import { IconDownload, Toolbar, ToolbarButton, ToolbarInput, ToolbarSeparator } from "selenium-ui"

export default function ToolbarInputDemo() {
  return (
    <Toolbar aria-label="Search and export">
      <ToolbarInput aria-label="Filter" placeholder="Filter rows" />
      <ToolbarSeparator />
      <ToolbarButton>
        <IconDownload />
        Export
      </ToolbarButton>
    </Toolbar>
  )
}
