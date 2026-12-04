import { Spinner } from "selenium-ui"

export default function SpinnerColor() {
  return (
    <>
      <Spinner className="text-primary" />
      <Spinner className="text-success" />
      <Spinner className="text-warning" />
      <Spinner className="text-danger" />
    </>
  )
}
