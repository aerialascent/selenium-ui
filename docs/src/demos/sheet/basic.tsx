import {
  Button,
  Field,
  FieldControl,
  FieldLabel,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "selenium-ui"

export default function SheetBasic() {
  return (
    <Sheet>
      <SheetTrigger render={<Button />}>Edit profile</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>Make changes to your profile. Click save when you're done.</SheetDescription>
        </SheetHeader>
        <Field>
          <FieldLabel>Name</FieldLabel>
          <FieldControl defaultValue="Ada Lovelace" />
        </Field>
        <SheetFooter>
          <SheetClose render={<Button />}>Cancel</SheetClose>
          <SheetClose render={<Button primary />}>Save</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
