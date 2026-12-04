import { Button, Tooltip } from "selenium-ui"

export default function TooltipBasic() {
  return <Tooltip anchor={<Button>Hover me</Button>} content="Be kind and enjoy the sun more" />
}
