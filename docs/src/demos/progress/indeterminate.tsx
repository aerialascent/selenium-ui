import { Progress } from "selenium-ui"

export default function ProgressIndeterminate() {
  return (
    <div className="w-full max-w-sm">
      <Progress value={null} label="Loading" />
    </div>
  )
}
