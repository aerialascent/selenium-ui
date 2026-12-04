import { Button, Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "selenium-ui"

export default function PopoverBasic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>Open popover</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Notifications</PopoverTitle>
        <PopoverDescription>You are all caught up. Good job!</PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}
