import type { ReactNode } from "react"
import type { ThemeColor } from "selenium-ui"
import { Grid, Labeled, type GridMin } from "./layout"

const themeColors = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
] as const satisfies readonly ThemeColor[]

type ColorGridProps = {
  min?: GridMin
  children: (color: ThemeColor) => ReactNode
}

export function ColorGrid({ min = "md", children }: ColorGridProps) {
  return (
    <Grid min={min}>
      {themeColors.map((color) => (
        <Labeled key={color} label={color}>
          {children(color)}
        </Labeled>
      ))}
    </Grid>
  )
}
