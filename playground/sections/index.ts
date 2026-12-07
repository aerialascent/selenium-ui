import type { ComponentType } from "react"
import { AccordionSection } from "./accordion"
import { AlertDialogSection } from "./alert-dialog"
import { AlertSection } from "./alert"
import { ContextMenuSection } from "./context-menu"
import { HoverCardSection } from "./hover-card"
import { InputOTPSection } from "./input-otp"
import { MenubarSection } from "./menubar"
import { AutocompleteSection } from "./autocomplete"
import { NavigationMenuSection } from "./navigation-menu"
import { ToolbarSection } from "./toolbar"
import { AvatarSection } from "./avatar"
import { BadgeSection } from "./badge"
import { BreadcrumbSection } from "./breadcrumb"
import { ButtonSection } from "./button"
import { CardSection } from "./card"
import { CheckboxSection } from "./checkbox"
import { CollapsibleSection } from "./collapsible"
import { ColorsSection } from "./colors"
import { ComboboxSection } from "./combobox"
import { CommandSection } from "./command"
import { CopyIconSection } from "./copy-icon"
import { DialogSection } from "./dialog"
import { DropdownMenuSection } from "./dropdown-menu"
import { DropdownSection } from "./dropdown"
import { FieldSection } from "./field"
import { GradientShimmerSection } from "./gradient-shimmer"
import { InputSection } from "./input"
import { LinkSection } from "./link"
import { LoadingSection } from "./loading"
import { NumberFieldSection } from "./number-field"
import { PaginationSection } from "./pagination"
import { PopoverSection } from "./popover"
import { ProgressSection } from "./progress"
import { RadioSection } from "./radio"
import { SelectSection } from "./select"
import { SeparatorSection } from "./separator"
import { ScrollAreaSection } from "./scroll-area"
import { SidebarSection } from "./sidebar"
import { SheetSection } from "./sheet"
import { SliderSection } from "./slider"
import { SwitchSection } from "./switch"
import { TableSection } from "./table"
import { TabsSection } from "./tabs"
import { TextareaSection } from "./textarea"
import { ToastSection } from "./toast"
import { ToggleButtonSection } from "./toggle-button"
import { ToggleSection } from "./toggle"
import { TooltipSection } from "./tooltip"
import { TypographySection } from "./typography"

const groups = [
  "Foundations",
  "Actions",
  "Selection",
  "Inputs",
  "Feedback",
  "Overlays",
  "Navigation",
  "Effects",
] as const

type SectionGroup = (typeof groups)[number]

type SectionEntry = {
  id: string
  title: string
  group: SectionGroup
  component: ComponentType
}

export const sections: readonly SectionEntry[] = [
  { id: "typography", title: "Typography", group: "Foundations", component: TypographySection },
  { id: "colors", title: "Colors", group: "Foundations", component: ColorsSection },
  { id: "button", title: "Button", group: "Actions", component: ButtonSection },
  { id: "link", title: "Link & CardLink", group: "Actions", component: LinkSection },
  { id: "toggle", title: "Toggle", group: "Actions", component: ToggleSection },
  { id: "toggle-button", title: "ToggleButton & Group", group: "Actions", component: ToggleButtonSection },
  { id: "checkbox", title: "Checkbox & CheckboxGroup", group: "Selection", component: CheckboxSection },
  { id: "radio", title: "Radio", group: "Selection", component: RadioSection },
  { id: "switch", title: "Switch", group: "Selection", component: SwitchSection },
  { id: "slider", title: "Slider", group: "Selection", component: SliderSection },
  { id: "input", title: "Input & SearchBar", group: "Inputs", component: InputSection },
  { id: "textarea", title: "Textarea", group: "Inputs", component: TextareaSection },
  { id: "number-field", title: "NumberField", group: "Inputs", component: NumberFieldSection },
  { id: "dropdown", title: "Dropdown", group: "Inputs", component: DropdownSection },
  { id: "select", title: "Select", group: "Inputs", component: SelectSection },
  { id: "combobox", title: "Combobox", group: "Inputs", component: ComboboxSection },
  { id: "autocomplete", title: "Autocomplete", group: "Inputs", component: AutocompleteSection },
  { id: "input-otp", title: "InputOTP", group: "Inputs", component: InputOTPSection },
  { id: "field", title: "Field", group: "Inputs", component: FieldSection },
  { id: "alert", title: "Alert", group: "Feedback", component: AlertSection },
  { id: "avatar", title: "Avatar", group: "Feedback", component: AvatarSection },
  { id: "table", title: "Table", group: "Feedback", component: TableSection },
  { id: "badge", title: "Badge", group: "Feedback", component: BadgeSection },
  { id: "card", title: "Card", group: "Feedback", component: CardSection },
  { id: "loading", title: "Spinner & Skeleton", group: "Feedback", component: LoadingSection },
  { id: "progress", title: "Progress", group: "Feedback", component: ProgressSection },
  { id: "tooltip", title: "Tooltip", group: "Feedback", component: TooltipSection },
  { id: "copy-icon", title: "CopyIcon", group: "Feedback", component: CopyIconSection },
  { id: "separator", title: "Separator", group: "Feedback", component: SeparatorSection },
  { id: "toast", title: "Toast", group: "Feedback", component: ToastSection },
  { id: "dialog", title: "Dialog", group: "Overlays", component: DialogSection },
  { id: "dropdown-menu", title: "DropdownMenu", group: "Overlays", component: DropdownMenuSection },
  { id: "command", title: "Command", group: "Overlays", component: CommandSection },
  { id: "sheet", title: "Sheet", group: "Overlays", component: SheetSection },
  { id: "alert-dialog", title: "AlertDialog", group: "Overlays", component: AlertDialogSection },
  { id: "hover-card", title: "HoverCard", group: "Overlays", component: HoverCardSection },
  { id: "context-menu", title: "ContextMenu", group: "Overlays", component: ContextMenuSection },
  { id: "popover", title: "Popover", group: "Overlays", component: PopoverSection },
  { id: "breadcrumb", title: "Breadcrumb", group: "Navigation", component: BreadcrumbSection },
  { id: "sidebar", title: "Sidebar", group: "Navigation", component: SidebarSection },
  { id: "menubar", title: "Menubar", group: "Navigation", component: MenubarSection },
  { id: "navigation-menu", title: "NavigationMenu", group: "Navigation", component: NavigationMenuSection },
  { id: "toolbar", title: "Toolbar", group: "Actions", component: ToolbarSection },
  { id: "pagination", title: "Pagination", group: "Navigation", component: PaginationSection },
  { id: "tabs", title: "Tabs", group: "Navigation", component: TabsSection },
  { id: "accordion", title: "Accordion", group: "Navigation", component: AccordionSection },
  { id: "collapsible", title: "Collapsible", group: "Navigation", component: CollapsibleSection },
  { id: "scroll-area", title: "ScrollArea", group: "Navigation", component: ScrollAreaSection },
  { id: "gradient-shimmer", title: "GradientShimmer", group: "Effects", component: GradientShimmerSection },
]

export const sectionIds = sections.map((section) => section.id)

export const groupedSections = groups.map((group) => ({
  group,
  sections: sections.filter((section) => section.group === group),
}))
