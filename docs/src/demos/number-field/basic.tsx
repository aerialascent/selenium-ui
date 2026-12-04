import { NumberField } from "selenium-ui"

export default function NumberFieldBasic() {
  return <NumberField defaultValue={4} min={0} max={10} aria-label="Quantity" width="160px" />
}
