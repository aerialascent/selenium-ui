import { Button, Input, Popover, PopoverClose, PopoverContent, PopoverTitle, PopoverTrigger } from "selenium-ui"

export default function PopoverForm() {
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>Rename</PopoverTrigger>
      <PopoverContent align="start" className="w-72">
        <PopoverTitle>Rename project</PopoverTitle>
        <Input aria-label="Project name" defaultValue="Selenium" />
        <div className="flex justify-end gap-2">
          <PopoverClose render={<Button transparent />}>Cancel</PopoverClose>
          <PopoverClose render={<Button primary />}>Save</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
}
