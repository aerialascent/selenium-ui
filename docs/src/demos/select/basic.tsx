import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "selenium-ui"

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
]

export default function SelectBasic() {
  return (
    <Select items={fruits}>
      <SelectTrigger aria-label="Fruit" className="w-[220px]">
        <SelectValue placeholder="Pick a fruit" />
      </SelectTrigger>
      <SelectContent>
        {fruits.map((fruit) => (
          <SelectItem key={fruit.value} value={fruit.value}>
            {fruit.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
