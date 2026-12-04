import { Avatar, AvatarFallback, AvatarGroup } from "selenium-ui"

export default function AvatarGroupDemo() {
  return (
    <AvatarGroup>
      {["AB", "CD", "EF", "+3"].map((initials) => (
        <Avatar key={initials}>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
  )
}
