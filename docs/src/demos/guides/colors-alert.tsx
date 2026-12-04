import { Alert, AlertTitle, Progress, type ThemeColor } from "selenium-ui"

const colors: ThemeColor[] = ["primary", "success", "warning", "danger"]

export default function ColorsAlert() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      {colors.map((color) => (
        <div key={color} className="flex flex-col gap-2">
          <Alert color={color}>
            <AlertTitle>{color}</AlertTitle>
          </Alert>
          <Progress value={60} color={color} label={color} />
        </div>
      ))}
    </div>
  )
}
