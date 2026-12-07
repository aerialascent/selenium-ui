import { IconPlus, Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink, ToolbarSeparator, ToolbarToggle } from "selenium-ui"

export default function ToolbarBasic() {
  return (
    <Toolbar aria-label="Text formatting">
      <ToolbarGroup>
        <ToolbarToggle aria-label="Bold" className="font-bold">
          B
        </ToolbarToggle>
        <ToolbarToggle aria-label="Italic" className="italic">
          I
        </ToolbarToggle>
        <ToolbarToggle aria-label="Underline" className="underline">
          U
        </ToolbarToggle>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton>
        <IconPlus />
        Insert
      </ToolbarButton>
      <ToolbarButton disabled>Disabled</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarLink href="https://base-ui.com/react/components/toolbar" target="_blank" rel="noreferrer">
        Help
      </ToolbarLink>
    </Toolbar>
  )
}
