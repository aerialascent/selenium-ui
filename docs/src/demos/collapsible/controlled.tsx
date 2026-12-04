import { useState } from "react"
import { Button, Collapsible, CollapsiblePanel, CollapsibleTrigger } from "selenium-ui"

export default function CollapsibleControlled() {
  const [open, setOpen] = useState(true)

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Button onClick={() => setOpen(!open)}>{open ? "Collapse" : "Expand"} from outside</Button>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger render={<Button transparent />}>Toggle panel</CollapsibleTrigger>
        <CollapsiblePanel>
          <p className="pt-2 text-secondary">The open state is owned by the parent component.</p>
        </CollapsiblePanel>
      </Collapsible>
    </div>
  )
}
