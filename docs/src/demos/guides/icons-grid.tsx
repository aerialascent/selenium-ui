import {
  IconArrowDown,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUp,
  IconBang,
  IconBoxes,
  IconCalendar,
  IconCheck,
  IconCheckCircle,
  IconChevronDown,
  IconChevronRight,
  IconChevronsUpDown,
  IconCopy,
  IconDashboard,
  IconDownload,
  IconEllipsis,
  IconError,
  IconExternalLink,
  IconFolder,
  IconHome,
  IconInbox,
  IconInfo,
  IconLink,
  IconLoader,
  IconLogOut,
  IconMinus,
  IconPlus,
  IconSearch,
  IconSettings,
  IconSidebar,
  IconSparkles,
  IconUsers,
  IconWarning,
  IconWorld,
  IconX,
} from "selenium-ui"

const icons = [
  ["IconArrowDown", IconArrowDown],
  ["IconArrowLeft", IconArrowLeft],
  ["IconArrowRight", IconArrowRight],
  ["IconArrowUp", IconArrowUp],
  ["IconCheck", IconCheck],
  ["IconCheckCircle", IconCheckCircle],
  ["IconChevronDown", IconChevronDown],
  ["IconChevronRight", IconChevronRight],
  ["IconCopy", IconCopy],
  ["IconDownload", IconDownload],
  ["IconEllipsis", IconEllipsis],
  ["IconExternalLink", IconExternalLink],
  ["IconWorld", IconWorld],
  ["IconInfo", IconInfo],
  ["IconLink", IconLink],
  ["IconLoader", IconLoader],
  ["IconMinus", IconMinus],
  ["IconError", IconError],
  ["IconPlus", IconPlus],
  ["IconSearch", IconSearch],
  ["IconBang", IconBang],
  ["IconWarning", IconWarning],
  ["IconX", IconX],
  ["IconBoxes", IconBoxes],
  ["IconCalendar", IconCalendar],
  ["IconChevronsUpDown", IconChevronsUpDown],
  ["IconFolder", IconFolder],
  ["IconHome", IconHome],
  ["IconInbox", IconInbox],
  ["IconDashboard", IconDashboard],
  ["IconLogOut", IconLogOut],
  ["IconSidebar", IconSidebar],
  ["IconSettings", IconSettings],
  ["IconSparkles", IconSparkles],
  ["IconUsers", IconUsers],
] as const

export default function IconsGrid() {
  return (
    <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
      {icons.map(([name, Icon]) => (
        <div key={name} className="flex items-center gap-2 rounded-mid bg-elevated-7 px-3 py-2">
          <Icon className="size-4 shrink-0" />
          <code className="truncate text-xs">{name}</code>
        </div>
      ))}
    </div>
  )
}
