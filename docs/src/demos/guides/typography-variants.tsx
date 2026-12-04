import { Text } from "selenium-ui"

const variants = ["display", "title", "heading", "subheading", "body", "caption"] as const

export default function TypographyVariants() {
  return (
    <div className="flex w-full flex-col gap-2">
      {variants.map((variant) => (
        <Text key={variant} variant={variant}>
          {variant}: The quick brown fox
        </Text>
      ))}
    </div>
  )
}
