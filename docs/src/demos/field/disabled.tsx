import { Field, FieldControl, FieldDescription, FieldLabel } from "selenium-ui"

export default function FieldDisabled() {
  return (
    <div className="w-full max-w-sm">
      <Field disabled>
        <FieldLabel>Username</FieldLabel>
        <FieldControl placeholder="Unavailable" />
        <FieldDescription>This field cannot be edited.</FieldDescription>
      </Field>
    </div>
  )
}
