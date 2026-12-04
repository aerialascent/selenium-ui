import {
  Button,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "selenium-ui"

export default function SheetNoClose() {
  return (
    <Sheet>
      <SheetTrigger render={<Button />}>Open</SheetTrigger>
      <SheetContent showClose={false}>
        <SheetHeader>
          <SheetTitle>No corner button</SheetTitle>
          <SheetDescription>Close it with the button below, Escape, or by clicking outside.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button primary />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
