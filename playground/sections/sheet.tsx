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
  type SheetSide,
} from "selenium-ui"
import { Example } from "../ui"

const sides: SheetSide[] = ["right", "left", "top", "bottom"]

export function SheetSection() {
  return (
    <Example>
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button />}>{side}</SheetTrigger>
          <SheetContent side={side}>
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
      ))}
    </Example>
  )
}
