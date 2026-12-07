import {
  IconDownload,
  IconPlus,
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
  ToolbarToggle,
} from "selenium-ui"
import { Example } from "../ui"

export function ToolbarSection() {
  return (
    <>
      <Example label="Horizontal">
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
      </Example>

      <Example label="With input">
        <Toolbar aria-label="Search and export">
          <ToolbarInput aria-label="Filter" placeholder="Filter rows" />
          <ToolbarSeparator />
          <ToolbarButton>
            <IconDownload />
            Export
          </ToolbarButton>
        </Toolbar>
      </Example>

      <Example label="Vertical">
        <Toolbar orientation="vertical" aria-label="Actions">
          <ToolbarButton>Cut</ToolbarButton>
          <ToolbarButton>Copy</ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton>Paste</ToolbarButton>
        </Toolbar>
      </Example>
    </>
  )
}
