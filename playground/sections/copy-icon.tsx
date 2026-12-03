import { useState } from "react"
import { Button, CopyIcon } from "selenium-ui"
import { Example } from "../ui"

export function CopyIconSection() {
  const [copied, setCopied] = useState(false)
  const toggle = () => setCopied((current) => !current)

  return (
    <Example>
      <Button onClick={toggle}>
        <CopyIcon check={copied} />
        Copy
      </Button>
      <Button onClick={toggle}>
        <CopyIcon check={copied} link />
        Link
      </Button>
    </Example>
  )
}
