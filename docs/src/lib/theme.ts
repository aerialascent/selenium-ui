import { useCallback, useEffect, useSyncExternalStore } from "react"

export type ThemeMode = "system" | "light" | "dark"

const KEY = "docs-theme"
const listeners = new Set<() => void>()

function read(): ThemeMode {
  try {
    const value = localStorage.getItem(KEY)
    return value === "light" || value === "dark" ? value : "system"
  } catch {
    return "system"
  }
}

function apply(mode: ThemeMode) {
  if (mode === "system") delete document.documentElement.dataset.theme
  else document.documentElement.dataset.theme = mode
}

export function useThemeMode() {
  const mode = useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    read,
    () => "system" as ThemeMode
  )

  useEffect(() => apply(mode), [mode])

  const setMode = useCallback((next: ThemeMode) => {
    try {
      if (next === "system") localStorage.removeItem(KEY)
      else localStorage.setItem(KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this tab only.
    }
    apply(next)
    listeners.forEach((listener) => listener())
  }, [])

  return [mode, setMode] as const
}
