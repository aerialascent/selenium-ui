import { Field, FieldControl, FieldDescription, FieldLabel } from "selenium-ui"

export default function FieldBasic() {
  return (
    <div className="w-full max-w-sm">
      <Field>
        <FieldLabel>Display name</FieldLabel>
        <FieldControl placeholder="Jane Doe" />
        <FieldDescription>Shown on your public profile.</FieldDescription>
      </Field>
    </div>
  )
}
