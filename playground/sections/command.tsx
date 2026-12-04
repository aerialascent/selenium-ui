import { useState } from "react"
import {
  Button,
  Command,
  CommandDialogContent,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
  Dialog,
  DialogTrigger,
  IconCopy,
  IconDownload,
  IconSearch,
} from "selenium-ui"
import { Example } from "../ui"

type CommandEntry = { value: string; label: string; shortcut?: string }
type CommandGroupData = { value: string; items: CommandEntry[] }

const groups: CommandGroupData[] = [
  {
    value: "Suggestions",
    items: [
      { value: "search", label: "Search tabs", shortcut: "⌘K" },
      { value: "download", label: "Downloads", shortcut: "⇧⌘J" },
    ],
  },
  {
    value: "Actions",
    items: [
      { value: "copy", label: "Copy page URL", shortcut: "⇧⌘C" },
      { value: "new-window", label: "New window", shortcut: "⌘N" },
      { value: "incognito", label: "New incognito window", shortcut: "⇧⌘N" },
    ],
  },
]

const icons: Record<string, React.ReactNode> = {
  search: <IconSearch />,
  download: <IconDownload />,
  copy: <IconCopy />,
}

function Items() {
  return (
    <CommandList>
      {(group: CommandGroupData) => (
        <CommandGroup key={group.value} heading={group.value} items={group.items}>
          {(item: CommandEntry) => (
            <CommandItem key={item.value} value={item}>
              {icons[item.value]}
              <span className="min-w-0 truncate">{item.label}</span>
              {item.shortcut ? <CommandShortcut>{item.shortcut}</CommandShortcut> : null}
            </CommandItem>
          )}
        </CommandGroup>
      )}
    </CommandList>
  )
}

export function CommandSection() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Example label="inline" column>
        <Command items={groups} className="max-w-md outline outline-[1.5px] -outline-offset-[1.5px] outline-elevated-10">
          <CommandInput aria-label="Search commands" placeholder="Type a command…" />
          <Items />
        </Command>
      </Example>
      <Example label="dialog">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button />}>Open command palette</DialogTrigger>
          <CommandDialogContent>
            <Command items={groups}>
              <CommandInput aria-label="Search commands" placeholder="Search for commands…" />
              <Items />
            </Command>
          </CommandDialogContent>
        </Dialog>
      </Example>
    </>
  )
}
