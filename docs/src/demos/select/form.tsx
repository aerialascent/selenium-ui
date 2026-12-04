import { Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "selenium-ui"
import { useState } from "react"

const roles = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
]

export default function SelectForm() {
  const [submitted, setSubmitted] = useState<string>()

  return (
    <form
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(String(new FormData(event.currentTarget).get("role")))
      }}
    >
      <Select items={roles} name="role" defaultValue="viewer" required>
        <SelectTrigger aria-label="Role" className="w-[220px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {roles.map((role) => (
            <SelectItem key={role.value} value={role.value}>
              {role.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button type="submit" primary>
        Submit
      </Button>
      {submitted ? <p className="sl-body">Submitted: {submitted}</p> : null}
    </form>
  )
}
