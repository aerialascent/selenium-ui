import { Button, useToast } from "selenium-ui"

export default function ToastTitleOnly() {
  const toast = useToast()

  return (
    <Button transparent onClick={() => toast.add({ title: "Copied to clipboard" })}>
      Title only
    </Button>
  )
}
