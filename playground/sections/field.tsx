import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "selenium-ui"
import { Example, Stack } from "../ui"

export function FieldSection() {
  return (
    <Example column>
      <Stack className="max-w-xl gap-5">
        <Field>
          <FieldLabel>Display name</FieldLabel>
          <FieldControl placeholder="Jane Doe" />
          <FieldDescription>Shown on your public profile.</FieldDescription>
        </Field>
        <Field invalid>
          <FieldLabel>Email</FieldLabel>
          <FieldControl type="email" defaultValue="not-an-email" />
          <FieldError match>Enter a valid email address.</FieldError>
        </Field>
        <Field disabled>
          <FieldLabel>Disabled field</FieldLabel>
          <FieldControl small placeholder="Unavailable" />
          <FieldDescription>This field cannot be edited.</FieldDescription>
        </Field>
      </Stack>
    </Example>
  )
}
