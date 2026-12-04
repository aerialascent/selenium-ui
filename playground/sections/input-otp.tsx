import { useState } from "react"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "selenium-ui"
import { Example, Stack } from "../ui"

export function InputOTPSection() {
  const [value, setValue] = useState("")

  return (
    <>
      <Example label="grouped, controlled">
        <Stack>
          <InputOTP length={6} value={value} onValueChange={setValue}>
            <InputOTPGroup>
              <InputOTPSlot />
              <InputOTPSlot />
              <InputOTPSlot />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot />
              <InputOTPSlot />
              <InputOTPSlot />
            </InputOTPGroup>
          </InputOTP>
          <span className="text-[14px] text-tertiary">Value: {value || "—"}</span>
        </Stack>
      </Example>
      <Example label="masked, ring color">
        <InputOTP length={4} mask ringColor="success">
          <InputOTPGroup>
            <InputOTPSlot />
            <InputOTPSlot />
            <InputOTPSlot />
            <InputOTPSlot />
          </InputOTPGroup>
        </InputOTP>
      </Example>
    </>
  )
}
