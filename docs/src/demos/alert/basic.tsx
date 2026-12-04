import { Alert, AlertDescription, AlertTitle } from "selenium-ui"

export default function AlertBasic() {
  return (
    <Alert className="max-w-md">
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>You can add components to your app with a single import.</AlertDescription>
    </Alert>
  )
}
