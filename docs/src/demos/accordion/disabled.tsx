import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "selenium-ui"

export default function AccordionDisabled() {
  return (
    <Accordion className="w-full max-w-md">
      <AccordionItem value="open">
        <AccordionHeader>
          <AccordionTrigger>Available</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>This item can be toggled.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="locked" disabled>
        <AccordionHeader>
          <AccordionTrigger>Unavailable</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>This item is disabled.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  )
}
