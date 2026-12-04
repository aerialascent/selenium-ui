import { useState } from "react"
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "selenium-ui"

export default function AccordionControlled() {
  const [value, setValue] = useState<string[]>(["one"])

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Accordion value={value} onValueChange={setValue}>
        <AccordionItem value="one">
          <AccordionHeader>
            <AccordionTrigger>First</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>The first panel.</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="two">
          <AccordionHeader>
            <AccordionTrigger>Second</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>The second panel.</AccordionPanel>
        </AccordionItem>
      </Accordion>
      <p className="text-center text-[14px] text-secondary">Open: {value.join(", ") || "none"}</p>
    </div>
  )
}
