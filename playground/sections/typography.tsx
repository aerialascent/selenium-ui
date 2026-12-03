import { Text } from "selenium-ui"
import { Example, Stack } from "../ui"

const variants = ["display", "title", "heading", "subheading", "body", "caption"] as const
const tones = ["primary", "secondary", "tertiary", "white"] as const

export function TypographySection() {
  return (
    <>
      <Example label="variants" column>
        <Stack className="gap-2">
          {variants.map((variant) => (
            <Text key={variant} variant={variant}>
              {variant}: The quick brown fox
            </Text>
          ))}
        </Stack>
      </Example>
      <Example label="tones">
        {tones.map((tone) => (
          <Text key={tone} tone={tone} className={tone === "white" ? "rounded-mid bg-accent px-3 py-1.5" : undefined}>
            {tone}
          </Text>
        ))}
      </Example>
      <Example label="tag and alignment" column>
        <Text tag="span">Custom span tag</Text>
        <Text variant="body" center className="w-full">
          Centered text
        </Text>
      </Example>
    </>
  )
}
