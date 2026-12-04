import { Alert, AlertDescription, AlertTitle } from "selenium-ui"
import type { ThemeColor } from "selenium-ui"
import { Example } from "../ui"

const colors: ThemeColor[] = ["default", "primary", "success", "warning", "danger"]

export function AlertSection() {
  return (
    <>
      <Example label="colors" column>
        {colors.map((color) => (
          <Alert key={color} color={color}>
            <AlertTitle>{color[0].toUpperCase() + color.slice(1)} alert</AlertTitle>
            <AlertDescription>Something worth your attention happened.</AlertDescription>
          </Alert>
        ))}
      </Example>
      <Example label="variants" column>
        <Alert>
          <AlertTitle>Title only</AlertTitle>
        </Alert>
        <Alert icon={false} color="primary">
          <AlertDescription>No icon, description only.</AlertDescription>
        </Alert>
      </Example>
    </>
  )
}
