import { NumberField } from "selenium-ui"

export default function NumberFieldDisabled() {
  return <NumberField disabled defaultValue={7} aria-label="Quantity" width="160px" />
}
