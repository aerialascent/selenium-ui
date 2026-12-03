import { useState } from "react"
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "selenium-ui"
import { Example } from "../ui"

export function DialogSection() {
  const [open, setOpen] = useState(false)

  return (
    <Example>
      <Dialog>
        <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
        <DialogContent>
          <DialogTitle>Delete project</DialogTitle>
          <DialogDescription>
            This permanently removes the project and everything inside it. This action cannot be undone.
          </DialogDescription>
          <DialogFooter>
            <DialogClose render={<Button transparent />}>Cancel</DialogClose>
            <DialogClose render={<Button primary />}>Delete</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Button onClick={() => setOpen(true)}>Controlled dialog</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Controlled</DialogTitle>
          <DialogDescription>Open state is owned by the parent: {open ? "open" : "closed"}.</DialogDescription>
          <DialogFooter>
            <Button primary onClick={() => setOpen(false)}>
              Got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Example>
  )
}
