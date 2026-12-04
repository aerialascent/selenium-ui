import { Input } from "selenium-ui"

export default function InputBasic() {
  return (
    <div className="w-full max-w-sm">
      <Input aria-label="Name" placeholder="Your name" />
    </div>
  )
}
