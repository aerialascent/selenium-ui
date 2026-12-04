import { Button, useToast } from "selenium-ui"

export default function ToastBasic() {
  const toast = useToast()

  return (
    <Button onClick={() => toast.add({ title: "Changes saved", description: "Your settings were updated." })}>
      Show toast
    </Button>
  )
}
