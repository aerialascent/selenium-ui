import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  type SheetSide,
} from "selenium-ui"

const sides: SheetSide[] = ["top", "right", "bottom", "left"]

export default function SheetSides() {
  return (
    <>
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button />}>{side}</SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Sheet from the {side}</SheetTitle>
              <SheetDescription>Slides in from the {side} edge of the screen.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      ))}
    </>
  )
}
