import {
  Button,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "selenium-ui"
import { Example } from "../ui"

export function PopoverSection() {
  return (
    <Example>
      <Popover>
        <PopoverTrigger render={<Button />}>Bottom (default)</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>You are all caught up.</PopoverDescription>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger render={<Button />}>Top with arrow</PopoverTrigger>
        <PopoverContent side="top" arrow>
          <PopoverTitle>Heads up</PopoverTitle>
          <PopoverDescription>Arrows follow the chosen side.</PopoverDescription>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger render={<Button />}>Right, start</PopoverTrigger>
        <PopoverContent side="right" align="start" arrow>
          <PopoverTitle>Aligned</PopoverTitle>
          <PopoverDescription>Right side, aligned to the start.</PopoverDescription>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger render={<Button />}>Left, end</PopoverTrigger>
        <PopoverContent side="left" align="end" arrow>
          <PopoverTitle>Aligned</PopoverTitle>
          <PopoverDescription>Left side, aligned to the end.</PopoverDescription>
        </PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger render={<Button primary />}>With action</PopoverTrigger>
        <PopoverContent align="start" sideOffset={12}>
          <PopoverTitle>Share link</PopoverTitle>
          <PopoverDescription>Anyone with the link can view this page.</PopoverDescription>
          <div className="flex justify-end pt-1">
            <PopoverClose render={<Button />}>Done</PopoverClose>
          </div>
        </PopoverContent>
      </Popover>
    </Example>
  )
}
