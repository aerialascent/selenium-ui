import { CardLink, IconArrowRight, IconExternalLink, Link } from "selenium-ui"
import { ColorGrid, Example, Stack } from "../ui"

export function LinkSection() {
  return (
    <>
      <Example label="link">
        <Link href="https://helium.computer">Plain external link</Link>
        <Link href="#colors">Hash link</Link>
      </Example>
      <Example label="button link">
        <Link button primary href="https://helium.computer/">
          <IconArrowRight />
          Primary button link
        </Link>
        <Link button href="https://helium.computer">
          <IconExternalLink />
          Button-style external link
        </Link>
      </Example>
      <Example label="colors">
        <ColorGrid>
          {(color) => (
            <Link button color={color} href="#colors">
              Link
            </Link>
          )}
        </ColorGrid>
      </Example>
      <Example label="card link" column>
        <Stack className="max-w-xl">
          <CardLink
            title="External link"
            desc="Outer link action card with supporting text."
            href="https://helium.computer"
          />
          <CardLink
            title="Disabled card link"
            desc="Outer link action card with supporting text."
            href="https://helium.computer"
            disabled
          />
        </Stack>
      </Example>
    </>
  )
}
