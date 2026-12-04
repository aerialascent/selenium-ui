import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "selenium-ui"

export default function FieldValidation() {
  return (
    <div className="w-full max-w-sm">
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <FieldControl type="email" required placeholder="you@example.com" />
        <FieldDescription>Validated when the field loses focus.</FieldDescription>
        <FieldError />
      </Field>
    </div>
  )
}
