import { IconArrowRight, IconExternalLink, Link } from "selenium-ui"

export default function LinkButton() {
  return (
    <>
      <Link button primary href="#link">
        <IconArrowRight />
        Primary
      </Link>
      <Link button href="https://base-ui.com">
        <IconExternalLink />
        External
      </Link>
    </>
  )
}
