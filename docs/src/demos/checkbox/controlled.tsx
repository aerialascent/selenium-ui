import { useState } from "react"
import { Checkbox, Text } from "selenium-ui"

export default function CheckboxControlled() {
  const [checked, setChecked] = useState(false)

  return (
    <div className="flex flex-col items-start gap-3">
      <Checkbox checked={checked} onCheckedChange={setChecked}>
        Subscribe to the newsletter
      </Checkbox>
      <Text>{checked ? "Subscribed" : "Not subscribed"}</Text>
    </div>
  )
}
