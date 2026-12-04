import { Text } from "selenium-ui"

const tones = ["primary", "secondary", "tertiary", "white"] as const

export default function TypographyTones() {
  return (
    <>
      {tones.map((tone) => (
        <Text key={tone} tone={tone} className={tone === "white" ? "rounded-mid bg-accent px-3 py-1.5" : undefined}>
          {tone}
        </Text>
      ))}
    </>
  )
}
