import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "selenium-ui"

export default function AccordionBasic() {
  return (
    <Accordion className="w-full max-w-md" defaultValue={["shipping"]}>
      <AccordionItem value="shipping">
        <AccordionHeader>
          <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Orders arrive within 3 to 5 business days.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionHeader>
          <AccordionTrigger>Can I return an item?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Yes, within 30 days of delivery, as long as it is unused.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionHeader>
          <AccordionTrigger>How do I contact support?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Email us any time and we will reply within a day.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  )
}
