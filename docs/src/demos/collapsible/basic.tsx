import { Button, Collapsible, CollapsiblePanel, CollapsibleTrigger, IconChevronDown } from "selenium-ui"

export default function CollapsibleBasic() {
  return (
    <Collapsible className="w-full max-w-sm">
      <CollapsibleTrigger render={<Button className="group" />}>
        Show details
        <IconChevronDown className="transition-transform duration-200 group-data-[panel-open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <div className="flex flex-col gap-2 pt-3 text-primary">
          <div className="rounded-mid bg-elevated-7 px-4 py-3">@selenium/ui</div>
          <div className="rounded-mid bg-elevated-7 px-4 py-3">@selenium/tokens</div>
          <div className="rounded-mid bg-elevated-7 px-4 py-3">@selenium/icons</div>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  )
}
