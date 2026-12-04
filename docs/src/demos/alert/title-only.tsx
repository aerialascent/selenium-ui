import { Alert, AlertTitle } from "selenium-ui"

export default function AlertTitleOnly() {
  return (
    <Alert color="success" className="max-w-md">
      <AlertTitle>Changes saved</AlertTitle>
    </Alert>
  )
}
