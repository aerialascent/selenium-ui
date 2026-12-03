import { useState } from "react"
import { NumberField } from "selenium-ui"
import { Example } from "../ui"

export function NumberFieldSection() {
  const [quantity, setQuantity] = useState<number | null>(3)

  return (
    <Example>
      <NumberField value={quantity} onValueChange={setQuantity} min={0} max={10} step={1} aria-label="Quantity" />
      <NumberField defaultValue={50} min={0} max={100} step={5} small aria-label="Step by five" />
      <NumberField defaultValue={1} disabled aria-label="Disabled number" />
    </Example>
  )
}
