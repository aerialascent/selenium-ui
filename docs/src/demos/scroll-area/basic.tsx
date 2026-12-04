import { ScrollArea } from "selenium-ui"

const items = Array.from({ length: 30 }, (_, index) => `Item ${index + 1}`)

export default function ScrollAreaBasic() {
  return (
    <ScrollArea className="h-56 w-64 rounded-card border-[1.5px] border-solid border-elevated-10">
      <div className="flex flex-col gap-2 p-4">
        {items.map((item) => (
          <div key={item}>{item}</div>
        ))}
      </div>
    </ScrollArea>
  )
}
