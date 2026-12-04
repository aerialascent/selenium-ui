import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "selenium-ui"
import { Example } from "../ui"

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "grape", label: "Grape" },
]

const vegetables = [
  { value: "carrot", label: "Carrot" },
  { value: "broccoli", label: "Broccoli" },
]

const all = [...fruits, ...vegetables]

export function SelectSection() {
  const [value, setValue] = useState<string | null>("banana")

  return (
    <Example>
      <Select items={all} value={value} onValueChange={setValue}>
        <SelectTrigger aria-label="Food" className="w-[220px]">
          <SelectValue placeholder="Pick something" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            {fruits.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Vegetables</SelectLabel>
            {vegetables.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <Select items={fruits}>
        <SelectTrigger aria-label="Placeholder" className="w-[220px]" ringColor="success">
          <SelectValue placeholder="Uncontrolled, success ring" />
        </SelectTrigger>
        <SelectContent>
          {fruits.map((item) => (
            <SelectItem key={item.value} value={item.value} disabled={item.value === "cherry"}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select items={fruits} disabled defaultValue="apple">
        <SelectTrigger aria-label="Disabled" className="w-[220px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>
    </Example>
  )
}
