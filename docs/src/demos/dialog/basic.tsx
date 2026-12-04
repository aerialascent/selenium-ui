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

export default function DialogBasic() {
  return (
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
  )
}
