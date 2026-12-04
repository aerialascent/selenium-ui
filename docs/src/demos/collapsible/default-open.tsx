import { Button, Collapsible, CollapsiblePanel, CollapsibleTrigger } from "selenium-ui"

export default function CollapsibleDefaultOpen() {
  return (
    <Collapsible defaultOpen className="w-full max-w-sm">
      <CollapsibleTrigger render={<Button />}>Toggle</CollapsibleTrigger>
      <CollapsiblePanel>
        <p className="pt-3 text-secondary">Starts open and can be collapsed.</p>
      </CollapsiblePanel>
    </Collapsible>
  )
}
