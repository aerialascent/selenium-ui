import { useState } from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  Text,
} from "selenium-ui"

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro", "Solid Start", "Qwik City"]

export default function ComboboxControlled() {
  const [value, setValue] = useState<string | null>("Astro")

  return (
    <div className="flex flex-col gap-3">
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
      <Text>Value: {value ?? "none"}</Text>
    </div>
  )
}
