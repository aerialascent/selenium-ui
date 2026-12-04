import { InputOTP, InputOTPGroup, InputOTPSlot } from "selenium-ui"

export default function InputOTPDisabled() {
  return (
    <InputOTP length={4} disabled defaultValue="1234">
      <InputOTPGroup>
        {Array.from({ length: 4 }, (_, index) => (
          <InputOTPSlot key={index} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )
}
