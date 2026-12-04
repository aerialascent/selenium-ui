import { Button, Dropdown } from "selenium-ui"

export default function DropdownForm() {
  return (
    <form
      className="flex items-center gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        alert(`plan = ${new FormData(event.currentTarget).get("plan")}`)
      }}
    >
      <Dropdown
        name="plan"
        required
        aria-label="Plan"
        placeholder="Choose a plan"
        width="200px"
        options={[
          { value: "free", label: "Free" },
          { value: "pro", label: "Pro" },
        ]}
      />
      <Button primary type="submit">
        Submit
      </Button>
    </form>
  )
}
