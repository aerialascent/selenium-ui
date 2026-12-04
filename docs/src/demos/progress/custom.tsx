import { Progress } from "selenium-ui"

export default function ProgressCustom() {
  return (
    <div className="w-full max-w-sm">
      <Progress
        value={40}
        label="Storage"
        trackClassName="h-[14px]"
        indicatorClassName="bg-gradient-to-r from-sky-400 to-fuchsia-500"
      />
    </div>
  )
}
