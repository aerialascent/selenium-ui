import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { useNavigate } from "react-router"
import {
  Button,
  Command,
  CommandDialogContent,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Dialog,
  IconSearch,
} from "selenium-ui"
import { docGroups, type DocEntry } from "../lib/nav"

type SearchContext = { open: () => void }
const Context = createContext<SearchContext | null>(null)

export const useSearch = () => {
  const context = useContext(Context)
  if (!context) throw new Error("useSearch must be used within SearchProvider")
  return context
}

type Item = { value: string; label: string; entry: DocEntry }

export function SearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const groups = useMemo(
    () =>
      docGroups.map(({ group, entries }) => ({
        value: group,
        items: entries.map((entry): Item => ({ value: `${entry.title} ${entry.description}`, label: entry.title, entry })),
      })),
    []
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing =
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))
      if ((event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const value = useMemo(() => ({ open: () => setOpen(true) }), [])

  return (
    <Context.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <CommandDialogContent>
          <Command items={groups} itemToStringValue={(item: Item) => item.value}>
            <CommandInput aria-label="Search documentation" placeholder="Search documentation…" />
            <CommandList>
              {(group: { value: string; items: Item[] }) => (
                <CommandGroup key={group.value} heading={group.value} items={group.items}>
                  {(item: Item) => (
                    <CommandItem
                      key={item.entry.path}
                      value={item}
                      onClick={() => {
                        setOpen(false)
                        void navigate(item.entry.path)
                      }}
                    >
                      <span className="min-w-0 truncate">{item.label}</span>
                    </CommandItem>
                  )}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </CommandDialogContent>
      </Dialog>
    </Context.Provider>
  )
}

/** Wide search trigger for the sidebar header. */
export function SearchField() {
  const { open } = useSearch()
  return (
    <Button onClick={open} className="h-9 w-full justify-start gap-2 px-3 text-[14px] font-normal text-tertiary">
      <IconSearch className="size-4" />
      <span className="flex-1 text-start">Search…</span>
      <kbd className="rounded-md bg-elevated-10 px-1.5 py-0.5 font-mono text-[12px] text-secondary">⌘K</kbd>
    </Button>
  )
}

/** Top-bar search trigger. `compact` hides the wide field on desktop, where the sidebar has its own. */
export function SearchButton({ compact = false }: { compact?: boolean }) {
  const { open } = useSearch()
  return (
    <>
      {compact ? null : (
        <Button onClick={open} className="hidden h-9 w-64 justify-start gap-2 px-3 text-[14px] font-normal text-tertiary md:inline-flex">
          <IconSearch className="size-4" />
          <span className="flex-1 text-start">Search documentation…</span>
          <kbd className="rounded-md bg-elevated-10 px-1.5 py-0.5 font-mono text-[12px] text-secondary">⌘K</kbd>
        </Button>
      )}
      <Button circle transparent aria-label="Search documentation" onClick={open} className={compact ? "md:hidden" : "md:hidden"}>
        <IconSearch className="size-[18px]" />
      </Button>
    </>
  )
}
