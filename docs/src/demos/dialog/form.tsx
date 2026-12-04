import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldControl,
  FieldLabel,
} from "selenium-ui"

export default function DialogForm() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Edit profile</DialogTrigger>
      <DialogContent>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Update how your name appears to others.</DialogDescription>
        <form className="flex flex-col gap-4" onSubmit={(event) => event.preventDefault()}>
          <Field>
            <FieldLabel>Display name</FieldLabel>
            <FieldControl defaultValue="Jane Doe" />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button transparent />}>Cancel</DialogClose>
            <DialogClose render={<Button primary type="submit" />}>Save</DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
