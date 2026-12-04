import { InputOTP, InputOTPGroup, InputOTPSlot } from "selenium-ui"

export default function InputOTPRingColor() {
  return (
    <InputOTP length={4} ringColor="success">
      <InputOTPGroup>
        {Array.from({ length: 4 }, (_, index) => (
          <InputOTPSlot key={index} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )
}
