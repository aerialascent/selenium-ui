import { Button, Spinner } from "selenium-ui"

export default function SpinnerInButton() {
  return (
    <Button disabled>
      <Spinner size={18} aria-hidden="true" />
      Saving
    </Button>
  )
}
