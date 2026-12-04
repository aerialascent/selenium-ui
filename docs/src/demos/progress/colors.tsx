import { Progress } from "selenium-ui"

const colors = ["default", "primary", "secondary", "success", "warning", "danger"] as const

export default function ProgressColors() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {colors.map((color) => (
        <Progress key={color} color={color} value={65} label={color} />
      ))}
    </div>
  )
}
