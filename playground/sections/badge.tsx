import { Badge, IconCheck } from "selenium-ui"
import type { ThemeColor } from "selenium-ui"
import { Example } from "../ui"

const colors: ThemeColor[] = ["default", "primary", "secondary", "success", "warning", "danger"]

export function BadgeSection() {
  return (
    <>
      {(["soft", "solid", "outline"] as const).map((variant) => (
        <Example key={variant} label={variant}>
          {colors.map((color) => (
            <Badge key={color} color={color} variant={variant}>
              {color}
            </Badge>
          ))}
        </Example>
      ))}
      <Example label="with icon">
        <Badge color="success">
          <IconCheck /> Verified
        </Badge>
      </Example>
    </>
  )
}
