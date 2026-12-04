import { useState } from "react"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "selenium-ui"

export default function InputOTPControlled() {
  const [value, setValue] = useState("")
  const [done, setDone] = useState(false)

  return (
    <div className="flex flex-col items-center gap-3">
      <InputOTP
        length={6}
        value={value}
        onValueChange={(next) => {
          setValue(next)
          setDone(false)
        }}
        onValueComplete={() => setDone(true)}
      >
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTPSlot key={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <span className="text-[14px] text-tertiary">
        {done ? `Code entered: ${value}` : `Value: ${value || "—"}`}
      </span>
    </div>
  )
}
