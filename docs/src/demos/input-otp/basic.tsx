import { InputOTP, InputOTPGroup, InputOTPSlot } from "selenium-ui"

export default function InputOTPBasic() {
  return (
    <InputOTP length={4}>
      <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
      </InputOTPGroup>
    </InputOTP>
  )
}
