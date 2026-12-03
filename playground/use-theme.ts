import { useEffect, useState, useSyncExternalStore } from "react"

export const themeModes = ["system", "light", "dark"] as const

export type ThemeMode = (typeof themeModes)[number]

const background = { key: "background", light: "#fbfcff", dark: "#0e1123" } as const

export const themeTokens = [
  { key: "foreground", light: "#0d1c64", dark: "#e3e6f2" },
  background,
  { key: "surface", light: background.light, dark: background.dark },
  { key: "accent", light: "#3450d1", dark: "#3450d1" },
  { key: "danger", light: "#d6334a", dark: "#ff6369" },
  { key: "success", light: "#218358", dark: "#4cc38a" },
  { key: "warning", light: "#ab6400", dark: "#ffb224" },
] as const

type ThemeToken = (typeof themeTokens)[number]

type Overrides = Partial<Record<ThemeToken["key"], string>>

export interface Theme {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
  hasOverrides: boolean
  colorOf: (token: ThemeToken) => string
  setColor: (key: ThemeToken["key"], value: string) => void
  reset: () => void
}

const darkSchemeQuery = "(prefers-color-scheme: dark)"

function subscribeToColorScheme(onChange: () => void) {
  const query = matchMedia(darkSchemeQuery)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

function prefersDarkScheme() {
  return matchMedia(darkSchemeQuery).matches
}

export function isThemeMode(value: unknown): value is ThemeMode {
  return themeModes.some((mode) => mode === value)
}

export function useTheme(): Theme {
  const [mode, setMode] = useState<ThemeMode>("system")
  const [overrides, setOverrides] = useState<Overrides>({})

  useEffect(() => {
    const root = document.documentElement
    if (mode === "system") delete root.dataset.theme
    else root.dataset.theme = mode
  }, [mode])

  useEffect(() => {
    const root = document.documentElement
    for (const { key } of themeTokens) {
      const value = overrides[key]
      if (value) root.style.setProperty(`--selenium-${key}`, value)
      else root.style.removeProperty(`--selenium-${key}`)
    }
  }, [overrides])

  const systemDark = useSyncExternalStore(subscribeToColorScheme, prefersDarkScheme)
  const dark = mode === "dark" || (mode === "system" && systemDark)

  return {
    mode,
    setMode,
    hasOverrides: Object.keys(overrides).length > 0,
    colorOf: (token) => {
      const inherited = token.key === "surface" ? overrides.background : undefined
      return overrides[token.key] ?? inherited ?? (dark ? token.dark : token.light)
    },
    setColor: (key, value) => setOverrides((current) => ({ ...current, [key]: value })),
    reset: () => setOverrides({}),
  }
}
