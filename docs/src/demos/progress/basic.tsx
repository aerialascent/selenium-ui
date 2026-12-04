import { Progress } from "selenium-ui"

export default function ProgressBasic() {
  return (
    <div className="w-full max-w-sm">
      <Progress value={60} label="Upload progress" />
    </div>
  )
}
