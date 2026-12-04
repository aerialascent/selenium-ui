import { useState } from "react"
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "selenium-ui"

export default function DialogControlled() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open controlled dialog</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>Controlled</DialogTitle>
          <DialogDescription>The parent owns the open state: {open ? "open" : "closed"}.</DialogDescription>
          <DialogFooter>
            <Button primary onClick={() => setOpen(false)}>
              Got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
