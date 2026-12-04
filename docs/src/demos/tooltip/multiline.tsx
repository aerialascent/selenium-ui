import { Button, Tooltip } from "selenium-ui"

export default function TooltipMultiline() {
  return <Tooltip anchor={<Button>Multi-line</Button>} content={"First line\nSecond line"} />
}
