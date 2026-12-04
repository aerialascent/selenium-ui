import { ScrollArea } from "selenium-ui"

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea scrollbars="horizontal" className="w-72 rounded-card border-[1.5px] border-solid border-elevated-10">
      <div className="flex w-max gap-3 p-4 pb-6">
        {Array.from({ length: 12 }, (_, index) => (
          <div key={index} className="flex size-20 items-center justify-center rounded-card bg-elevated-10">
            {index + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
