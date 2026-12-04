import { Dropdown } from "selenium-ui"

export default function DropdownDisabled() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Dropdown aria-label="Disabled dropdown" placeholder="Disabled" width="200px" disabled />
      <Dropdown
        aria-label="Partly disabled"
        placeholder="Disabled option"
        width="200px"
        options={[
          { value: "a", label: "Available" },
          { value: "b", label: "Unavailable", disabled: true },
        ]}
      />
    </div>
  )
}
