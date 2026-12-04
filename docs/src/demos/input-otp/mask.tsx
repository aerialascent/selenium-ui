import { InputOTP, InputOTPGroup, InputOTPSlot } from "selenium-ui"

export default function InputOTPMask() {
  return (
    <InputOTP length={4} mask defaultValue="12">
      <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
      </InputOTPGroup>
    </InputOTP>
  )
}
