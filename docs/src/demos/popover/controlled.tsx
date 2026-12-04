import { useState } from "react"
import {
  Button,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "selenium-ui"

export default function PopoverControlled() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex items-center gap-3">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button />}>{open ? "Close" : "Open"}</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Controlled</PopoverTitle>
          <PopoverDescription>The open state lives in your component.</PopoverDescription>
          <PopoverClose render={<Button primary />}>Got it</PopoverClose>
        </PopoverContent>
      </Popover>
      <Button transparent onClick={() => setOpen(true)}>
        Open from outside
      </Button>
    </div>
  )
}
