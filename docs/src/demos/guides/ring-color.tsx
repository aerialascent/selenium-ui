import { Button, Input, Switch, type ThemeColor } from "selenium-ui"

const colors: ThemeColor[] = ["primary", "success", "warning", "danger", "secondary"]

export default function RingColor() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {colors.map((color) => (
        <Button key={color} ringColor={color}>
          {color}
        </Button>
      ))}
      <Input aria-label="Danger ring" placeholder="Focus me" ringColor="danger" />
    </div>
  )
}
