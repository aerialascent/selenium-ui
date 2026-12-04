import { Badge, type ThemeColor } from "selenium-ui"

const colors: ThemeColor[] = ["default", "primary", "secondary", "success", "warning", "danger"]
const variants = ["soft", "solid", "outline"] as const

export default function BadgeColors() {
  return (
    <div className="flex flex-col gap-3">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <Badge key={color} color={color} variant={variant}>
              {color}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  )
}
