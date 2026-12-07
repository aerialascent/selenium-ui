import { useState } from "react"
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
} from "selenium-ui"
import { Example } from "../ui"

const tags = ["react", "typescript", "tailwind", "vite", "base-ui", "accessibility", "animation", "testing"]

type Group = { value: string; items: string[] }
const groups: Group[] = [
  { value: "Fruits", items: ["Apple", "Banana", "Cherry"] },
  { value: "Vegetables", items: ["Carrot", "Broccoli", "Spinach"] },
]

export function AutocompleteSection() {
  const [value, setValue] = useState("")

  return (
    <>
      <Example label="Basic">
        <Autocomplete items={tags}>
          <AutocompleteInput aria-label="Tag" placeholder="Search tags" width="260px" />
          <AutocompleteContent>
            <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
            <AutocompleteList>
              {(tag: string) => (
                <AutocompleteItem key={tag} value={tag}>
                  {tag}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Example>

      <Example label="Controlled, with clear and trigger">
        <Autocomplete items={tags} value={value} onValueChange={setValue}>
          <AutocompleteInput aria-label="Controlled tag" placeholder="Search tags" width="260px" showClear showTrigger />
          <AutocompleteContent>
            <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
            <AutocompleteList>
              {(tag: string) => (
                <AutocompleteItem key={tag} value={tag}>
                  {tag}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
        <span className="sl-body text-tertiary">Typed: {value || "nothing yet"}</span>
      </Example>

      <Example label="Groups and small">
        <Autocomplete items={groups}>
          <AutocompleteInput aria-label="Food" placeholder="Search food" width="240px" small />
          <AutocompleteContent>
            <AutocompleteEmpty>No results.</AutocompleteEmpty>
            <AutocompleteList>
              {(group: Group) => (
                <AutocompleteGroup key={group.value} items={group.items}>
                  <AutocompleteLabel>{group.value}</AutocompleteLabel>
                  <AutocompleteCollection>
                    {(item: string) => (
                      <AutocompleteItem key={item} value={item}>
                        {item}
                      </AutocompleteItem>
                    )}
                  </AutocompleteCollection>
                </AutocompleteGroup>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </Example>
    </>
  )
}
