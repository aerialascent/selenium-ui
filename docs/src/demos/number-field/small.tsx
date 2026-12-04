import { NumberField } from "selenium-ui"

export default function NumberFieldSmall() {
  return <NumberField small defaultValue={2} aria-label="Quantity" width="140px" />
}
