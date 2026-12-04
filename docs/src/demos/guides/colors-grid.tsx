import { Badge, Button, Switch, type ThemeColor } from "selenium-ui"

const colors: ThemeColor[] = ["default", "primary", "secondary", "success", "warning", "danger"]

export default function ColorsGrid() {
  return (
    <div className="grid w-full max-w-xl grid-cols-[auto_1fr_1fr_1fr] items-center gap-x-4 gap-y-3">
      {colors.map((color) => (
        <div key={color} className="contents">
          <code className="text-sm">{color}</code>
          <Button color={color}>Button</Button>
          <Switch defaultChecked color={color}>Switch</Switch>
          <Badge color={color}>Badge</Badge>
        </div>
      ))}
    </div>
  )
}
