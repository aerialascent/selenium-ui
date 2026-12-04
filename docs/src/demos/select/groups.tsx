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

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
]
const vegetables = [
  { value: "carrot", label: "Carrot" },
  { value: "broccoli", label: "Broccoli" },
]

export default function SelectGroups() {
  return (
    <Select items={[...fruits, ...vegetables]}>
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
  )
}
