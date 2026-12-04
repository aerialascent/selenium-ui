import { Button, Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "selenium-ui"

export default function PopoverArrow() {
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>With arrow</PopoverTrigger>
      <PopoverContent arrow>
        <PopoverTitle>Pointing at the trigger</PopoverTitle>
        <PopoverDescription>The arrow follows the side the popup is placed on.</PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}
