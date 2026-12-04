import {
  Button,
  IconArrowRight,
  IconCheck,
  IconDownload,
  IconExternalLink,
  IconX,
  Text,
} from "selenium-ui"
import { ColorGrid, Example, Row, Stack } from "../ui"

type Kind = { primary?: false; transparent?: false } | { primary: true } | { transparent: true }

const kinds: { label: string; kind: Kind }[] = [
  { label: "default", kind: {} },
  { label: "primary", kind: { primary: true } },
  { label: "transparent", kind: { transparent: true } },
]

function CardBody({ title, children }: { title: string; children: string }) {
  return (
    <div className="grid w-full min-w-0 gap-0.5">
      <Text variant="subheading">{title}</Text>
      <Text variant="body">{children}</Text>
    </div>
  )
}

export function ButtonSection() {
  return (
    <>
      {kinds.map(({ label, kind }) => (
        <Example key={label} label={label}>
          <Button {...kind}>Continue</Button>
          <Button {...kind}>
            <IconDownload /> Download
          </Button>
          <Button {...kind} circle aria-label="Open link">
            <IconExternalLink />
          </Button>
          <Button {...kind} selected>
            <IconCheck /> Selected
          </Button>
          <Button {...kind} disabled>
            <IconX /> Disabled
          </Button>
        </Example>
      ))}
      <Example label="colors">
        <ColorGrid min="lg">
          {(color) => (
            <Row>
              <Button color={color}>Button</Button>
              <Button color={color} selected>
                Selected
              </Button>
            </Row>
          )}
        </ColorGrid>
      </Example>
      <Example label="card" column>
        <Stack className="max-w-xl">
          <Button card>
            <CardBody title="Privacy and security">
              Card buttons can hold titles, descriptions, and trailing icons.
            </CardBody>
            <IconArrowRight />
          </Button>
          <Button card>
            <IconDownload />
            <CardBody title="Download an archive">The same card action layout with a leading icon.</CardBody>
          </Button>
          <Button card disabled>
            <IconCheck />
            <CardBody title="Disabled card with icons">
              A card action can show leading and trailing icons together. Card's text can also be very long, so
              it has to be split into several lines.
            </CardBody>
            <IconArrowRight />
          </Button>
        </Stack>
      </Example>
      <Example label="ringColor (Tab to focus)">
        {(["primary", "secondary", "success", "warning", "danger"] as const).map((ringColor) => (
          <Button key={ringColor} ringColor={ringColor}>
            {ringColor}
          </Button>
        ))}
      </Example>
    </>
  )
}
