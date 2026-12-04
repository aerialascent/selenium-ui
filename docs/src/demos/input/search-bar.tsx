import { useState } from "react"
import { SearchBar } from "selenium-ui"

export default function InputSearchBar() {
  const [query, setQuery] = useState("")

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <SearchBar
        aria-label="Search"
        placeholder="Search…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <SearchBar small aria-label="Search small" placeholder="Small search" width="min(240px, 100%)" />
    </div>
  )
}
