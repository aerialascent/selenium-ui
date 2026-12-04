import { ScrollArea } from "selenium-ui"
import { Example } from "../ui"

const items = Array.from({ length: 30 }, (_, index) => `Item ${index + 1}`)

export function ScrollAreaSection() {
  return (
    <>
      <Example label="vertical">
        <ScrollArea className="h-56 w-64 rounded-mid bg-elevated-5">
          <div className="flex flex-col gap-1 p-3">
            {items.map((item) => (
              <div key={item} className="rounded-[8px] px-3 py-2 text-primary hover:bg-elevated-10">
                {item}
              </div>
            ))}
          </div>
        </ScrollArea>
      </Example>
      <Example label="both">
        <ScrollArea scrollbars="both" className="h-40 w-64 rounded-mid bg-elevated-5">
          <div className="grid w-[600px] grid-cols-6 gap-2 p-3">
            {Array.from({ length: 36 }, (_, index) => (
              <div key={index} className="rounded-[8px] bg-elevated-10 py-3 text-center text-primary">
                {index + 1}
              </div>
            ))}
          </div>
        </ScrollArea>
      </Example>
    </>
  )
}
