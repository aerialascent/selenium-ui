import { Button, IconArrowRight, IconDownload, Text } from "selenium-ui"

export default function ButtonCard() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Button card>
        <div className="grid w-full min-w-0 gap-0.5">
          <Text variant="subheading">Privacy and security</Text>
          <Text variant="body">Card buttons hold a title, a description and trailing icons.</Text>
        </div>
        <IconArrowRight />
      </Button>
      <Button card>
        <IconDownload />
        <div className="grid w-full min-w-0 gap-0.5">
          <Text variant="subheading">Download an archive</Text>
          <Text variant="body">The same layout with a leading icon.</Text>
        </div>
      </Button>
    </div>
  )
}
