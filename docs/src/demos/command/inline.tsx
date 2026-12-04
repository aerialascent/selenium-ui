import { Command, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "selenium-ui"

type Entry = { value: string; label: string; shortcut?: string }
type Group = { value: string; items: Entry[] }

const groups: Group[] = [
  {
    value: "Suggestions",
    items: [
      { value: "search", label: "Search tabs", shortcut: "⌘K" },
      { value: "downloads", label: "Downloads", shortcut: "⇧⌘J" },
    ],
  },
  {
    value: "Actions",
    items: [
      { value: "copy", label: "Copy page URL", shortcut: "⇧⌘C" },
      { value: "window", label: "New window", shortcut: "⌘N" },
    ],
  },
]

export default function CommandInline() {
  return (
    <Command items={groups} className="max-w-md outline outline-[1.5px] -outline-offset-[1.5px] outline-elevated-10">
      <CommandInput aria-label="Search commands" placeholder="Type a command…" />
      <CommandList>
        {(group: Group) => (
          <CommandGroup key={group.value} heading={group.value} items={group.items}>
            {(item: Entry) => (
              <CommandItem key={item.value} value={item}>
                <span className="min-w-0 truncate">{item.label}</span>
                {item.shortcut ? <CommandShortcut>{item.shortcut}</CommandShortcut> : null}
              </CommandItem>
            )}
          </CommandGroup>
        )}
      </CommandList>
    </Command>
  )
}
