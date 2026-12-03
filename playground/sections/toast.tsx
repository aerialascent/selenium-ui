import { Button, useToast } from "selenium-ui"
import { Example } from "../ui"

export function ToastSection() {
  const toast = useToast()

  return (
    <Example>
      <Button onClick={() => toast.add({ title: "Changes saved", description: "Your settings were updated." })}>
        Show toast
      </Button>
      <Button
        onClick={() =>
          toast.add({
            title: "Sticky toast",
            description: "This one stays until you dismiss it.",
            timeout: 0,
          })
        }
      >
        Show sticky toast
      </Button>
      <Button transparent onClick={() => toast.add({ title: "Title only" })}>
        Title only
      </Button>
      <Button transparent onClick={() => toast.close()}>
        Close all
      </Button>
    </Example>
  )
}
