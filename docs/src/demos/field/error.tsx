import { Field, FieldControl, FieldError, FieldLabel } from "selenium-ui"

export default function FieldErrorDemo() {
  return (
    <div className="w-full max-w-sm">
      <Field invalid>
        <FieldLabel>Email</FieldLabel>
        <FieldControl type="email" defaultValue="not-an-email" />
        <FieldError match>Enter a valid email address.</FieldError>
      </Field>
    </div>
  )
}
