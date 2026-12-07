export type DocGroup = "Getting Started" | "Components"

export type DocEntry = {
  title: string
  path: string
  group: DocGroup
  description: string
  /** Slug of the matching Base UI page, e.g. `switch` → base-ui.com/react/components/switch. */
  baseUi?: string
}

const guide = (slug: string, title: string, description: string): DocEntry => ({
  title,
  path: slug ? `/docs/${slug}` : "/docs",
  group: "Getting Started",
  description,
})

const component = (slug: string, title: string, description: string, baseUi?: string): DocEntry => ({
  title,
  path: `/docs/components/${slug}`,
  group: "Components",
  description,
  baseUi,
})

export const docs: readonly DocEntry[] = [
  guide("", "Introduction", "React components built on Base UI and Tailwind CSS, with a soft, glassy look."),
  guide("installation", "Installation", "Install selenium-ui and wire up Tailwind, styles and the theme."),
  guide("theming", "Theming", "Change colors, fonts and light or dark mode with a handful of CSS variables."),
  guide("theme-presets", "Theme Presets", "Copy-paste color themes: red, blue, green, yellow, purple, white and black."),
  guide("colors", "Colors", "The shared color prop and the ThemeColor palette."),
  guide("focus-ring", "Focus ring", "How focus rings work, and how to recolor them per component or globally."),
  guide("glass", "Glass surfaces", "The translucent, blurred surface used by popups and overlays."),
  guide("typography", "Typography", "Text sizes, tones and the Text component."),
  guide("icons", "Icons", "The icon set re-exported from lucide-react."),
  component("accordion", "Accordion", "A stack of headings that each reveal a panel of content.", "accordion"),
  component("alert", "Alert", "A callout that displays a short, important message."),
  component("alert-dialog", "Alert Dialog", "A modal that interrupts the user and requires a response.", "alert-dialog"),
  component("autocomplete", "Autocomplete", "A text input that suggests values as you type.", "autocomplete"),
  component("avatar", "Avatar", "An image that represents a user, with a fallback.", "avatar"),
  component("badge", "Badge", "A small label for status, counts or categories."),
  component("breadcrumb", "Breadcrumb", "The path to the current page within a hierarchy."),
  component("button", "Button", "A clickable control that triggers an action.", "button"),
  component("card", "Card", "A container for related content, plus CardLink for clickable cards."),
  component("checkbox", "Checkbox", "A control that toggles a value, and CheckboxGroup for sets of them.", "checkbox"),
  component("collapsible", "Collapsible", "A panel that expands and collapses.", "collapsible"),
  component("combobox", "Combobox", "An input with a filterable list of options.", "combobox"),
  component("command", "Command", "A searchable command palette, inline or in a dialog.", "autocomplete"),
  component("context-menu", "Context Menu", "A menu opened by right-clicking an area.", "context-menu"),
  component("copy-icon", "Copy Icon", "An icon that animates between copy and check states."),
  component("dialog", "Dialog", "A modal window layered over the page.", "dialog"),
  component("dropdown", "Dropdown", "A compact select with a styled trigger."),
  component("dropdown-menu", "Dropdown Menu", "A menu of actions opened from a button.", "menu"),
  component("field", "Field", "Pairs a control with its label, description and error.", "field"),
  component("gradient-shimmer", "Gradient Shimmer", "An animated WebGL gradient background."),
  component("hover-card", "Hover Card", "A preview card that appears when hovering a link.", "preview-card"),
  component("input", "Input", "A text field, plus SearchBar.", "input"),
  component("input-otp", "Input OTP", "A segmented input for one-time codes."),
  component("link", "Link", "An anchor with external-link handling, plus button styling."),
  component("menubar", "Menubar", "A horizontal bar of menus, like a desktop app.", "menubar"),
  component("navigation-menu", "Navigation Menu", "A bar of links and triggers that open shared, animated panels.", "navigation-menu"),
  component("number-field", "Number Field", "A numeric input with steppers and scrubbing.", "number-field"),
  component("pagination", "Pagination", "Navigation between pages of content."),
  component("popover", "Popover", "A floating panel anchored to a trigger.", "popover"),
  component("progress", "Progress", "Shows how far along a task is.", "progress"),
  component("radio", "Radio", "A single-choice control, plus RadioGroup.", "radio"),
  component("scroll-area", "Scroll Area", "A scrollable region with styled scrollbars.", "scroll-area"),
  component("select", "Select", "A list of options in a popup, picked from a trigger.", "select"),
  component("separator", "Separator", "A visual divider between content.", "separator"),
  component("sheet", "Sheet", "A dialog that slides in from the edge of the screen.", "dialog"),
  component("sidebar", "Sidebar", "A collapsible, resizable navigation sidebar."),
  component("skeleton", "Skeleton", "A placeholder shown while content loads."),
  component("slider", "Slider", "Pick a value or range by dragging a thumb.", "slider"),
  component("spinner", "Spinner", "An indicator for indeterminate loading."),
  component("switch", "Switch", "A toggle between on and off.", "switch"),
  component("table", "Table", "A responsive table for rows and columns of data."),
  component("tabs", "Tabs", "Layered sections of content shown one at a time.", "tabs"),
  component("textarea", "Textarea", "A multi-line text field.", "field"),
  component("toast", "Toast", "A brief, non-blocking notification.", "toast"),
  component("toggle", "Toggle", "A two-state button.", "toggle"),
  component("toggle-button", "Toggle Button", "A pressable button, plus ToggleButtonGroup.", "toggle-group"),
  component("toolbar", "Toolbar", "A row of buttons, toggles and inputs with shared arrow-key navigation.", "toolbar"),
  component("tooltip", "Tooltip", "A hint shown on hover or focus.", "tooltip"),
]

export const docGroups: readonly { group: DocGroup; entries: readonly DocEntry[] }[] = (
  ["Getting Started", "Components"] as const
).map((group) => ({ group, entries: docs.filter((entry) => entry.group === group) }))

export function normalizePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, "")
  return trimmed === "" ? "/" : trimmed
}

export function findDoc(pathname: string) {
  const path = normalizePath(pathname)
  const index = docs.findIndex((entry) => entry.path === path)
  if (index < 0) return null
  return { entry: docs[index]!, previous: docs[index - 1] ?? null, next: docs[index + 1] ?? null }
}

/** `/docs/components/switch` → `./content/components/switch.mdx`, `/docs` → `./content/index.mdx`. */
export function contentKey(path: string) {
  const relative = path.replace(/^\/docs\/?/, "")
  return `./content/${relative === "" ? "index" : relative}.mdx`
}
