import { Button, Tooltip } from "selenium-ui"
import { Example } from "../ui"

export function TooltipSection() {
  return (
    <Example>
      <Tooltip anchor={<Button>I have a tip, hover me</Button>} content="Be kind and enjoy the sun more" />
      <Tooltip anchor={<Button>Multi-line</Button>} content={"First line\nSecond line"} />
    </Example>
  )
}
