import { ScrollArea } from "selenium-ui"

export default function ScrollAreaBoth() {
  return (
    <ScrollArea scrollbars="both" className="h-56 w-72 rounded-card border-[1.5px] border-solid border-elevated-10">
      <div className="grid w-[640px] grid-cols-6 gap-2 p-4">
        {Array.from({ length: 60 }, (_, index) => (
          <div key={index} className="flex h-12 items-center justify-center rounded-md bg-elevated-10">
            {index + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
