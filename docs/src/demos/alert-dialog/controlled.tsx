import { useState } from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  Button,
} from "selenium-ui"

export default function AlertDialogControlled() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState("Nothing discarded yet.")

  return (
    <>
      <Button onClick={() => setOpen(true)}>Discard draft</Button>
      <span className="text-[14px] text-secondary">{status}</span>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogTitle>Discard draft?</AlertDialogTitle>
          <AlertDialogDescription>Your unsaved changes will be lost.</AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel render={<Button transparent />}>Keep editing</AlertDialogCancel>
            <AlertDialogAction render={<Button primary onClick={() => setStatus("Draft discarded.")} />}>
              Discard
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
