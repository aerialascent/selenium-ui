import { cn } from "selenium-ui"
import { Example, Grid, Labeled } from "../ui"

type Swatch = { name: string; className: string }

const groups: { label: string; swatches: Swatch[] }[] = [
  {
    label: "surfaces",
    swatches: [
      { name: "background", className: "bg-background" },
      { name: "surface", className: "bg-surface" },
      { name: "tooltip", className: "bg-tooltip" },
    ],
  },
  {
    label: "text",
    swatches: [
      { name: "primary", className: "bg-primary" },
      { name: "secondary", className: "bg-secondary" },
      { name: "tertiary", className: "bg-tertiary" },
    ],
  },
  {
    label: "accent",
    swatches: [
      { name: "accent", className: "bg-accent" },
      { name: "accent hover", className: "bg-sl-blue-hover" },
      { name: "accent press", className: "bg-sl-blue-press" },
      { name: "on accent", className: "bg-on-accent" },
      { name: "on secondary", className: "bg-on-secondary" },
    ],
  },
  {
    label: "status",
    swatches: [
      { name: "danger", className: "bg-danger" },
      { name: "success", className: "bg-success" },
      { name: "warning", className: "bg-warning" },
      { name: "on danger", className: "bg-on-danger" },
      { name: "on success", className: "bg-on-success" },
      { name: "on warning", className: "bg-on-warning" },
    ],
  },
  {
    label: "elevated",
    swatches: [
      { name: "5", className: "bg-elevated-5" },
      { name: "7", className: "bg-elevated-7" },
      { name: "10", className: "bg-elevated-10" },
      { name: "15", className: "bg-elevated-15" },
      { name: "20", className: "bg-elevated-20" },
      { name: "25", className: "bg-elevated-25" },
      { name: "30", className: "bg-elevated-30" },
      { name: "40", className: "bg-elevated-40" },
      { name: "50", className: "bg-elevated-50" },
    ],
  },
]

function SwatchGrid({ swatches }: { swatches: Swatch[] }) {
  return (
    <Grid min="sm">
      {swatches.map(({ name, className }) => (
        <Labeled key={name} label={name}>
          <div
            className={cn(
              "h-14 w-full rounded-mid outline outline-[1.5px] -outline-offset-[1.5px] outline-elevated-10",
              className
            )}
          />
        </Labeled>
      ))}
    </Grid>
  )
}

export function ColorsSection() {
  return (
    <>
      {groups.map(({ label, swatches }) => (
        <Example key={label} label={label}>
          <SwatchGrid swatches={swatches} />
        </Example>
      ))}
    </>
  )
}
