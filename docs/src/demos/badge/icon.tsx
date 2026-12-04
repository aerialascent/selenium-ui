import { Badge, IconCheck, IconWarning } from "selenium-ui"

export default function BadgeIcon() {
  return (
    <>
      <Badge color="success">
        <IconCheck /> Verified
      </Badge>
      <Badge color="warning" variant="outline">
        <IconWarning /> Pending
      </Badge>
    </>
  )
}
