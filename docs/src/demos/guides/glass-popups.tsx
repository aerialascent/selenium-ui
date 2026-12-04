import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Tooltip,
} from "selenium-ui"

const backdrop =
  "bg-[radial-gradient(circle_at_15%_25%,#ff7a9c,transparent_40%),radial-gradient(circle_at_85%_75%,#4de0c0,transparent_40%),linear-gradient(120deg,#7a8cff,#a06bff)]"

export default function GlassPopups() {
  return (
    <div className={`flex h-[300px] w-full flex-wrap items-center justify-center gap-3 rounded-card ${backdrop}`}>
      <Popover>
        <PopoverTrigger render={<Button />}>Popover</PopoverTrigger>
        <PopoverContent className="p-4">Translucent and blurred.</PopoverContent>
      </Popover>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Tooltip anchor={<Button>Tooltip</Button>} content="Hover or focus me" />
    </div>
  )
}
