export type PresetColors = {
  foreground: string
  background: string
  accent: string
  danger: string
  success: string
  warning: string
  surface?: string
}

export type Preset = {
  id: string
  title: string
  /** `light` or `dark` presets are single-mode: they hold regardless of the OS setting. */
  mode: "auto" | "light" | "dark"
  light?: PresetColors
  dark?: PresetColors
}

const lightStatus = { danger: "#d6334a", success: "#218358", warning: "#ab6400" }
const darkStatus = { danger: "#ff6369", success: "#4cc38a", warning: "#ffb224" }
// Slightly deeper than the library defaults so text on danger/success/warning fills clears 4.5:1.
const lightStatusDeep = { danger: "#c92a3f", success: "#1a7a4d", warning: "#946200" }

export const presets: readonly Preset[] = [
  {
    id: "red",
    title: "Red",
    mode: "auto",
    // Danger moves to a deeper berry so it stays distinct from the red accent.
    light: {
      foreground: "#2d1216",
      background: "#fffafa",
      surface: "#ffffff",
      accent: "#d1233d",
      ...lightStatusDeep,
      danger: "#a4133c",
    },
    dark: {
      foreground: "#fbe9ea",
      background: "#170d0f",
      surface: "#201316",
      accent: "#dc3248",
      ...darkStatus,
      danger: "#ff8da1",
    },
  },
  {
    id: "blue",
    title: "Blue (default)",
    mode: "auto",
    light: { foreground: "#0d1c64", background: "#fbfcff", accent: "#3450d1", ...lightStatus },
    dark: { foreground: "#e3e6f2", background: "#0e1123", accent: "#3450d1", ...darkStatus },
  },
  {
    id: "green",
    title: "Green",
    mode: "auto",
    // Success shifts to teal so it reads differently from the green accent.
    light: {
      foreground: "#0f2a1d",
      background: "#f7fdf9",
      surface: "#ffffff",
      accent: "#26803a",
      ...lightStatusDeep,
      success: "#0f766e",
    },
    dark: {
      foreground: "#e6f4ec",
      background: "#09130e",
      surface: "#102019",
      accent: "#5ccd6b",
      ...darkStatus,
      success: "#2dd4bf",
    },
  },
  {
    id: "yellow",
    title: "Yellow",
    mode: "auto",
    // Warning shifts to orange so it stays distinct from the yellow accent. The light accent is a deep gold:
    // a bright yellow cannot reach text contrast on a light page.
    light: {
      foreground: "#33280a",
      background: "#fffdf3",
      surface: "#ffffff",
      accent: "#9f6300",
      ...lightStatusDeep,
      warning: "#c2410c",
    },
    dark: {
      foreground: "#f7f1d9",
      background: "#14110a",
      surface: "#1e190e",
      accent: "#ffd60a",
      ...darkStatus,
      warning: "#ff9f43",
    },
  },
  {
    id: "purple",
    title: "Purple",
    mode: "auto",
    light: {
      foreground: "#241447",
      background: "#fcfaff",
      surface: "#ffffff",
      accent: "#6d3fd9",
      ...lightStatusDeep,
    },
    dark: {
      foreground: "#ece6fb",
      background: "#110c1f",
      surface: "#1a1330",
      accent: "#a78bfa",
      ...darkStatus,
    },
  },
  {
    id: "white",
    title: "White (light)",
    mode: "light",
    light: {
      foreground: "#18181b",
      background: "#ffffff",
      accent: "#18181b",
      danger: "#dc2626",
      success: "#16a34a",
      warning: "#ca8a04",
    },
  },
  {
    id: "black",
    title: "Black (dark)",
    mode: "dark",
    dark: {
      foreground: "#fafafa",
      background: "#000000",
      surface: "#0a0a0a",
      accent: "#fafafa",
      ...darkStatus,
    },
  },
]

const block = (colors: PresetColors, indent: string) =>
  [
    `--selenium-foreground: ${colors.foreground};`,
    `--selenium-background: ${colors.background};`,
    colors.surface ? `--selenium-surface: ${colors.surface};` : null,
    `--selenium-accent: ${colors.accent};`,
    `--selenium-danger: ${colors.danger};`,
    `--selenium-success: ${colors.success};`,
    `--selenium-warning: ${colors.warning};`,
  ]
    .filter(Boolean)
    .map((line) => `${indent}${line}`)
    .join("\n")

/** The copy-paste CSS for a preset. */
export function presetCss(preset: Preset) {
  if (preset.mode !== "auto") {
    const colors = (preset.mode === "light" ? preset.light : preset.dark)!
    return `/* Also set <html data-theme="${preset.mode}"> so mode-dependent tints match. */\n:root {\n${block(colors, "  ")}\n}`
  }
  return [
    `:root {\n${block(preset.light!, "  ")}\n}`,
    `:root[data-theme="dark"] {\n${block(preset.dark!, "  ")}\n}`,
    `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n${block(preset.dark!, "    ")}\n  }\n}`,
  ].join("\n\n")
}

/** Mode-dependent values the library sets on :root; repeated so a scoped sample is faithful in either page mode. */
export const modeTuning = {
  light: {
    "--sl-mode-secondary-mix": "74%",
    "--sl-mode-tertiary-mix": "58%",
    "--sl-mode-elevated-accent": "100%",
    "--sl-mode-tooltip-accent": "8%",
    "--sl-mode-shadow-accent": "50%",
    "--sl-mode-shadow-alpha": "50%",
  },
  dark: {
    "--sl-mode-secondary-mix": "62%",
    "--sl-mode-tertiary-mix": "48%",
    "--sl-mode-elevated-accent": "30%",
    "--sl-mode-tooltip-accent": "30%",
    "--sl-mode-shadow-accent": "30%",
    "--sl-mode-shadow-alpha": "40%",
  },
} as const
