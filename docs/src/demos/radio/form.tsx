import { Button, Radio, RadioGroup } from "selenium-ui"

export default function RadioForm() {
  return (
    <form
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        alert(`Selected: ${data.get("size")}`)
      }}
    >
      <RadioGroup name="size" defaultValue="m" aria-label="Size" required>
        <Radio value="s">Small</Radio>
        <Radio value="m">Medium</Radio>
        <Radio value="l">Large</Radio>
      </RadioGroup>
      <Button type="submit" primary>
        Submit
      </Button>
    </form>
  )
}
