import { useState } from "react"
import { Button, Switch, Text } from "selenium-ui"

export default function SwitchForm() {
  const [result, setResult] = useState("")

  return (
    <form
      className="flex flex-col items-start gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))))
      }}
    >
      <Switch name="marketing" value="yes" defaultChecked>
        Marketing emails
      </Switch>
      <Button type="submit">Submit</Button>
      <Text>{result || "Submit to see the form data."}</Text>
    </form>
  )
}
