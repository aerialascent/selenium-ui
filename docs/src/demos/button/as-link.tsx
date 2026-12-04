import { Button, IconExternalLink } from "selenium-ui"

export default function ButtonAsLink() {
  return (
    <Button render={<a href="https://base-ui.com" target="_blank" rel="noreferrer" />} nativeButton={false}>
      Base UI <IconExternalLink />
    </Button>
  )
}
