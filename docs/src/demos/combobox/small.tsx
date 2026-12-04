import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "selenium-ui"

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]

export default function ComboboxSmall() {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput aria-label="Framework" placeholder="Small, no trigger" small showTrigger={false} width="220px" />
      <ComboboxContent>
        <ComboboxEmpty>Nothing here.</ComboboxEmpty>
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
