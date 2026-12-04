import { Link } from "selenium-ui"

export default function LinkExternal() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Link href="#link">Same page (no target)</Link>
      <Link href="https://base-ui.com">External (opens in a new tab)</Link>
      <Link href="https://base-ui.com" target="_self">
        External with target="_self"
      </Link>
    </div>
  )
}
