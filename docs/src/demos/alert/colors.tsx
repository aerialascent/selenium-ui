import { Alert, AlertDescription, AlertTitle, type ThemeColor } from "selenium-ui"

const colors: ThemeColor[] = ["default", "primary", "success", "warning", "danger"]

export default function AlertColors() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {colors.map((color) => (
        <Alert key={color} color={color}>
          <AlertTitle className="capitalize">{color}</AlertTitle>
          <AlertDescription>The icon follows the color.</AlertDescription>
        </Alert>
      ))}
    </div>
  )
}
