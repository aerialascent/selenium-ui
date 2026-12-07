import { useState } from "react"
import { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteList } from "selenium-ui"

const cities = ["Amsterdam", "Berlin", "Copenhagen", "Dublin", "Edinburgh", "Florence", "Geneva", "Helsinki"]

export default function AutocompleteControls() {
  const [value, setValue] = useState("")

  return (
    <div className="flex flex-col items-start gap-3">
      <Autocomplete items={cities} value={value} onValueChange={setValue}>
        <AutocompleteInput aria-label="City" placeholder="Search cities" width="260px" showClear showTrigger />
        <AutocompleteContent>
          <AutocompleteEmpty>No cities found.</AutocompleteEmpty>
          <AutocompleteList>
            {(city: string) => (
              <AutocompleteItem key={city} value={city}>
                {city}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <p className="sl-body text-tertiary">Typed: {value || "nothing yet"}</p>
    </div>
  )
}
