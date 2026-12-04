import { Button } from "selenium-ui"

export default function ButtonDisabled() {
  return (
    <>
      <Button disabled>Default</Button>
      <Button primary disabled>
        Primary
      </Button>
      <Button transparent disabled>
        Transparent
      </Button>
    </>
  )
}
