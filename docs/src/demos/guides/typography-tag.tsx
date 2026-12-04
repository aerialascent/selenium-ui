import { Text } from "selenium-ui"

export default function TypographyTag() {
  return (
    <div className="flex w-full flex-col gap-2">
      <Text tag="span">Rendered as a span</Text>
      <Text variant="body" center>Centered text</Text>
    </div>
  )
}
