import { CardLink } from "selenium-ui"

export default function CardLinkDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <CardLink
        title="Base UI docs"
        desc="Opens in a new tab with an external-link icon."
        href="https://base-ui.com"
      />
      <CardLink title="Unavailable" desc="A disabled card link is not focusable." href="https://base-ui.com" disabled />
    </div>
  )
}
