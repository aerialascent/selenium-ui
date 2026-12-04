import { Command, CommandInput, CommandItem, CommandList } from "selenium-ui"

const items = ["Dashboard", "Projects", "Team", "Billing", "Settings"]

export default function CommandFlat() {
  return (
    <Command
      items={items}
      className="max-w-sm outline outline-[1.5px] -outline-offset-[1.5px] outline-elevated-10"
    >
      <CommandInput aria-label="Go to" placeholder="Go to…" />
      <CommandList emptyMessage="Nothing matches.">
        {(item: string) => (
          <CommandItem key={item} value={item}>
            {item}
          </CommandItem>
        )}
      </CommandList>
    </Command>
  )
}
