import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "selenium-ui"
import { Example } from "../ui"

const questions = [
  { title: "What is Prism?", answer: "A calm, glassy design language for interfaces." },
  {
    title: "Does it support dark mode?",
    answer: "Yes. Every color is a token that adapts to the system color scheme automatically.",
  },
  {
    title: "Can I disable an item?",
    answer: "Pass disabled to an item to take it out of the interaction flow.",
  },
]

function Questions({ prefix }: { prefix: string }) {
  return questions.map(({ title, answer }, index) => (
    <AccordionItem key={title} value={`${prefix}-${index + 1}`}>
      <AccordionHeader>
        <AccordionTrigger>{title}</AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel>{answer}</AccordionPanel>
    </AccordionItem>
  ))
}

export function AccordionSection() {
  return (
    <>
      <Example label="single" column>
        <Accordion defaultValue={["single-1"]} className="w-full max-w-xl">
          <Questions prefix="single" />
        </Accordion>
      </Example>
      <Example label="multiple" column>
        <Accordion multiple defaultValue={["multi-1", "multi-3"]} className="w-full max-w-xl">
          <Questions prefix="multi" />
        </Accordion>
      </Example>
      <Example label="disabled" column>
        <Accordion disabled className="w-full max-w-xl">
          <AccordionItem value="disabled-1">
            <AccordionHeader>
              <AccordionTrigger>Disabled accordion</AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>Hidden</AccordionPanel>
          </AccordionItem>
        </Accordion>
      </Example>
    </>
  )
}
