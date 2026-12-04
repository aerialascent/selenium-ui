import { useState } from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "selenium-ui"
import { Example } from "../ui"

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro", "Solid Start", "Qwik City"]

export function ComboboxSection() {
  const [value, setValue] = useState<string | null>("Astro")

  return (
    <Example>
      <Combobox items={frameworks} value={value} onValueChange={setValue}>
        <ComboboxInput aria-label="Framework" placeholder="Select a framework" width="260px" showClear />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>

      <Combobox items={frameworks}>
        <ComboboxInput aria-label="Small framework" placeholder="Small, no trigger" small showTrigger={false} width="220px" />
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
    </Example>
  )
}
