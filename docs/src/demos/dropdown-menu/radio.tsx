import { useState } from "react"
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "selenium-ui"

export default function DropdownMenuRadio() {
  const [person, setPerson] = useState("pedro")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button />}>Assignee ({person})</DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={person} onValueChange={setPerson}>
          <DropdownMenuLabel>People</DropdownMenuLabel>
          <DropdownMenuRadioItem value="pedro">Pedro</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="colm">Colm</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
