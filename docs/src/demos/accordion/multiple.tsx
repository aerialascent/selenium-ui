import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "selenium-ui"

export default function AccordionMultiple() {
  return (
    <Accordion className="w-full max-w-md" multiple defaultValue={["a", "b"]}>
      {["a", "b", "c"].map((id) => (
        <AccordionItem key={id} value={id}>
          <AccordionHeader>
            <AccordionTrigger>Section {id.toUpperCase()}</AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel>Several sections can stay open at once.</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
