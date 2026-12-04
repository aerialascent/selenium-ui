import { Button, Popover, PopoverContent, PopoverDescription, PopoverTrigger } from "selenium-ui"

const sides = ["top", "right", "bottom", "left"] as const

export default function PopoverPlacement() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {sides.map((side) => (
        <Popover key={side}>
          <PopoverTrigger render={<Button />}>{side}</PopoverTrigger>
          <PopoverContent side={side} align="center" arrow>
            <PopoverDescription>Placed on the {side}.</PopoverDescription>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}
