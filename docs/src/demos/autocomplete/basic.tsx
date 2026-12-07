import { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteList } from "selenium-ui"

const tags = ["react", "typescript", "tailwind", "vite", "base-ui", "accessibility", "animation", "testing"]

export default function AutocompleteBasic() {
  return (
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
  )
}
