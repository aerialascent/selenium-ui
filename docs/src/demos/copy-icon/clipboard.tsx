import { useState } from "react"
import { Button, CopyIcon } from "selenium-ui"

export default function CopyIconClipboard() {
  const [copied, setCopied] = useState(false)

  function copy() {
    void navigator.clipboard.writeText("npm install selenium-ui")
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Button onClick={copy}>
      <CopyIcon check={copied} />
      npm install selenium-ui
    </Button>
  )
}
