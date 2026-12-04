import { NumberField } from "selenium-ui"

export default function NumberFieldStep() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <NumberField defaultValue={50} step={5} min={0} max={100} aria-label="Step of 5" width="160px" />
      <NumberField
        defaultValue={19.99}
        step={0.01}
        format={{ style: "currency", currency: "USD" }}
        aria-label="Price"
        width="180px"
      />
    </div>
  )
}
