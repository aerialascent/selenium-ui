import { InputOTP, InputOTPGroup, InputOTPSlot } from "selenium-ui"

export default function InputOTPAlphanumeric() {
  return (
    <InputOTP length={5} validationType="alphanumeric" normalizeValue={(value) => value.toUpperCase()}>
      <InputOTPGroup>
        {Array.from({ length: 5 }, (_, index) => (
          <InputOTPSlot key={index} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )
}
