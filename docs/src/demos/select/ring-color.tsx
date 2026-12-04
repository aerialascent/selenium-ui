import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "selenium-ui"

const items = [
  { value: "a", label: "Option A" },
  { value: "b", label: "Option B" },
]

export default function SelectRingColor() {
  return (
    <Select items={items}>
      <SelectTrigger aria-label="Option" ringColor="success" className="w-[220px]">
        <SelectValue placeholder="Focus me (success ring)" />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
