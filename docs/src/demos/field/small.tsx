import { Field, FieldControl, FieldLabel } from "selenium-ui"

export default function FieldSmall() {
  return (
    <div className="w-full max-w-sm">
      <Field>
        <FieldLabel>Coupon code</FieldLabel>
        <FieldControl small placeholder="SAVE20" />
      </Field>
    </div>
  )
}
