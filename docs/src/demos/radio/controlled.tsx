import { useState } from "react"
import { Radio, RadioGroup, Text } from "selenium-ui"

export default function RadioControlled() {
  const [plan, setPlan] = useState("free")

  return (
    <div className="flex flex-col gap-3">
      <RadioGroup value={plan} onValueChange={setPlan} aria-label="Plan">
        <Radio value="free">Free</Radio>
        <Radio value="pro">Pro</Radio>
        <Radio value="team">Team</Radio>
      </RadioGroup>
      <Text>Selected: {plan}</Text>
    </div>
  )
}
