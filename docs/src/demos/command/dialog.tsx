import {
  Button,
  Command,
  CommandDialogContent,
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

const items = [
  { value: "search", label: "Search tabs", shortcut: "⌘K", icon: <IconSearch /> },
  { value: "downloads", label: "Downloads", shortcut: "⇧⌘J", icon: <IconDownload /> },
  { value: "copy", label: "Copy page URL", shortcut: "⇧⌘C", icon: <IconCopy /> },
]

export default function CommandDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Open command palette</DialogTrigger>
      <CommandDialogContent>
        <Command items={items}>
          <CommandInput aria-label="Search commands" placeholder="Search for commands…" />
          <CommandList>
            {(item: (typeof items)[number]) => (
              <CommandItem key={item.value} value={item}>
                {item.icon}
                <span className="min-w-0 truncate">{item.label}</span>
                <CommandShortcut>{item.shortcut}</CommandShortcut>
              </CommandItem>
            )}
          </CommandList>
        </Command>
      </CommandDialogContent>
    </Dialog>
  )
}
