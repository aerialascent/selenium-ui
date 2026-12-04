import { Field, FieldControl, FieldDescription, FieldLabel } from "selenium-ui"

export default function InputInField() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel>Display name</FieldLabel>
      <FieldControl placeholder="Jane Doe" />
      <FieldDescription>Shown on your public profile.</FieldDescription>
    </Field>
  )
}
