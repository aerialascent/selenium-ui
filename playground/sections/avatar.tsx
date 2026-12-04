import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "selenium-ui"
import { Example } from "../ui"

export function AvatarSection() {
  return (
    <>
      <Example label="sizes">
        <Avatar size="sm">
          <AvatarFallback>sm</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>md</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>lg</AvatarFallback>
        </Avatar>
      </Example>
      <Example label="image & fallback">
        <Avatar>
          <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Sample user" />
          <AvatarFallback>SU</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="/broken.png" alt="" />
          <AvatarFallback>AB</AvatarFallback>
        </Avatar>
      </Example>
      <Example label="group">
        <AvatarGroup>
          {["AB", "CD", "EF", "+3"].map((initials) => (
            <Avatar key={initials}>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
      </Example>
    </>
  )
}
