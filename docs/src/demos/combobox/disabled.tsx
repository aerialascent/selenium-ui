import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "selenium-ui"

export default function ComboboxDisabled() {
  return (
    <Combobox items={["Astro"]} disabled defaultValue="Astro">
      <ComboboxInput aria-label="Framework" width="260px" />
      <ComboboxContent>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
