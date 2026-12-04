import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "selenium-ui"

const sizes = [
  { value: "sm", label: "Small" },
  { value: "md", label: "Medium" },
  { value: "lg", label: "Large" },
]

export default function SelectControlled() {
  const [value, setValue] = useState<string | null>("md")

  return (
    <div className="flex flex-col items-start gap-3">
      <Select items={sizes} value={value} onValueChange={setValue}>
        <SelectTrigger aria-label="Size" className="w-[220px]">
          <SelectValue placeholder="Pick a size" />
        </SelectTrigger>
        <SelectContent>
          {sizes.map((size) => (
            <SelectItem key={size.value} value={size.value}>
              {size.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="sl-body">Value: {value ?? "none"}</p>
    </div>
  )
}
