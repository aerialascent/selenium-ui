import { useState } from "react"
import { Button, CopyIcon } from "selenium-ui"

export default function CopyIconLink() {
  const [copied, setCopied] = useState(false)

  return (
    <Button onClick={() => setCopied((current) => !current)}>
      <CopyIcon check={copied} link />
      Copy link
    </Button>
  )
}
