import { Separator } from "selenium-ui"

export default function SeparatorVertical() {
  return (
    <div className="flex h-8 items-center gap-4 text-[15px]">
      <span>Overview</span>
      <Separator orientation="vertical" />
      <span>Activity</span>
      <Separator orientation="vertical" />
      <span>Settings</span>
    </div>
  )
}
