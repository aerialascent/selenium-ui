import { Button, useToast } from "selenium-ui"

export default function ToastSticky() {
  const toast = useToast()

  return (
    <>
      <Button
        onClick={() =>
          toast.add({ title: "Sticky toast", description: "Stays until you dismiss it.", timeout: 0 })
        }
      >
        Show sticky toast
      </Button>
      <Button transparent onClick={() => toast.close()}>
        Close all
      </Button>
    </>
  )
}
