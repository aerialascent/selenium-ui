import { useState } from "react"
import { IconArrowRight, IconChevronDown, Input, SearchBar } from "selenium-ui"
import { Example, Stack } from "../ui"

export function InputSection() {
  const [search, setSearch] = useState("")
  const [text, setText] = useState("")
  const [email, setEmail] = useState("")
  const [shortcut, setShortcut] = useState("")

  return (
    <>
      <Example label="search bar" column>
        <Stack className="max-w-xl">
          <SearchBar
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            width="min(320px,100%)"
            placeholder="Search bangs"
            aria-label="Search bangs"
          />
          <SearchBar
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            small
            placeholder="Search shortcuts"
            aria-label="Search shortcuts"
          />
          <SearchBar defaultValue="Uncontrolled" placeholder="Uncontrolled search" aria-label="Uncontrolled search" />
        </Stack>
      </Example>
      <Example label="input" column>
        <Stack className="max-w-xl">
          <Input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Text input"
            aria-label="Text input"
          />
          <Input
            value={text}
            onChange={(event) => setText(event.target.value)}
            small
            placeholder="Small input with custom width"
            aria-label="Small input with custom width"
            width="min(320px,100%)"
          />
          <Input defaultValue="Uncontrolled" aria-label="Uncontrolled input" />
          <Input type="number" placeholder="Number input" aria-label="Number input" />
          <Input placeholder="Disabled input" aria-label="Disabled input" disabled />
        </Stack>
      </Example>
      <Example label="accessories" column>
        <Stack className="max-w-xl">
          <Input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            placeholder="Email address"
            aria-label="Email address"
            leading={<IconArrowRight />}
          />
          <Input
            value={shortcut}
            onChange={(event) => setShortcut(event.target.value)}
            aria-label="Keyboard shortcut"
            trailing={<IconChevronDown />}
          />
          <Input
            small
            placeholder="Small with accessories"
            aria-label="Small with accessories"
            leading={<IconArrowRight />}
            trailing={<IconChevronDown />}
          />
        </Stack>
      </Example>
    </>
  )
}
