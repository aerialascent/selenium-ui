import { Dropdown } from "selenium-ui"

const channels = [
  { value: "stable", label: "Stable channel" },
  { value: "beta", label: "Beta channel" },
  { value: "alpha", label: "Alpha channel" },
]

export default function DropdownBasic() {
  return <Dropdown aria-label="Release channel" placeholder="Release channel" width="220px" options={channels} />
}
