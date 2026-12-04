import { NumberField } from "selenium-ui"

export default function NumberFieldLabels() {
  return (
    <NumberField
      defaultValue={1}
      min={1}
      aria-label="Seats"
      decrementLabel="Remove a seat"
      incrementLabel="Add a seat"
      placeholder="Seats"
      width="160px"
    />
  )
}
