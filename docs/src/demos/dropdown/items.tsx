import { Dropdown, DropdownItem } from "selenium-ui"

export default function DropdownItems() {
  return (
    <Dropdown aria-label="Operating system" placeholder="Operating system" width="220px">
      <DropdownItem value="mac">macOS</DropdownItem>
      <DropdownItem value="linux">Linux</DropdownItem>
      <DropdownItem value="windows" disabled>
        Windows (disabled)
      </DropdownItem>
    </Dropdown>
  )
}
