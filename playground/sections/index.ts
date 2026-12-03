import type { ComponentType } from "react"
import { AccordionSection } from "./accordion"
import { ButtonSection } from "./button"
import { CheckboxSection } from "./checkbox"
import { ColorsSection } from "./colors"
import { CopyIconSection } from "./copy-icon"
import { DialogSection } from "./dialog"
import { DropdownSection } from "./dropdown"
import { FieldSection } from "./field"
import { GradientShimmerSection } from "./gradient-shimmer"
import { InputSection } from "./input"
import { LinkSection } from "./link"
import { LoadingSection } from "./loading"
import { NumberFieldSection } from "./number-field"
import { PopoverSection } from "./popover"
import { ProgressSection } from "./progress"
import { RadioSection } from "./radio"
import { SeparatorSection } from "./separator"
import { SliderSection } from "./slider"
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
  { id: "slider", title: "Slider", group: "Selection", component: SliderSection },
  { id: "input", title: "Input & SearchBar", group: "Inputs", component: InputSection },
  { id: "textarea", title: "Textarea", group: "Inputs", component: TextareaSection },
  { id: "number-field", title: "NumberField", group: "Inputs", component: NumberFieldSection },
  { id: "dropdown", title: "Dropdown", group: "Inputs", component: DropdownSection },
  { id: "field", title: "Field", group: "Inputs", component: FieldSection },
  { id: "loading", title: "Spinner & Skeleton", group: "Feedback", component: LoadingSection },
  { id: "progress", title: "Progress", group: "Feedback", component: ProgressSection },
  { id: "tooltip", title: "Tooltip", group: "Feedback", component: TooltipSection },
  { id: "copy-icon", title: "CopyIcon", group: "Feedback", component: CopyIconSection },
  { id: "separator", title: "Separator", group: "Feedback", component: SeparatorSection },
  { id: "toast", title: "Toast", group: "Feedback", component: ToastSection },
  { id: "dialog", title: "Dialog", group: "Overlays", component: DialogSection },
  { id: "popover", title: "Popover", group: "Overlays", component: PopoverSection },
  { id: "tabs", title: "Tabs", group: "Navigation", component: TabsSection },
  { id: "accordion", title: "Accordion", group: "Navigation", component: AccordionSection },
  { id: "gradient-shimmer", title: "GradientShimmer", group: "Effects", component: GradientShimmerSection },
]

export const sectionIds = sections.map((section) => section.id)

export const groupedSections = groups.map((group) => ({
  group,
  sections: sections.filter((section) => section.group === group),
}))
