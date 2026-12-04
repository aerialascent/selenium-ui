import { Button, IconCheck, IconDownload, IconExternalLink } from "selenium-ui"

export default function ButtonIcons() {
  return (
    <>
      <Button>
        <IconDownload /> Download
      </Button>
      <Button circle aria-label="Open link">
        <IconExternalLink />
      </Button>
      <Button selected>
        <IconCheck /> Selected
      </Button>
    </>
  )
}
