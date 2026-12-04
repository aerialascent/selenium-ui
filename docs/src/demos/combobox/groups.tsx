import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxCollection,
} from "selenium-ui"

type Group = { value: string; items: string[] }

const groups: Group[] = [
  { value: "Fruits", items: ["Apple", "Banana", "Cherry"] },
  { value: "Vegetables", items: ["Carrot", "Broccoli", "Spinach"] },
]

export default function ComboboxGroups() {
  return (
    <Combobox items={groups}>
      <ComboboxInput aria-label="Food" placeholder="Search food" width="260px" />
      <ComboboxContent>
        <ComboboxEmpty>No results.</ComboboxEmpty>
        <ComboboxList>
          {(group: Group) => (
            <ComboboxGroup key={group.value} items={group.items}>
              <ComboboxLabel>{group.value}</ComboboxLabel>
              <ComboboxCollection>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
