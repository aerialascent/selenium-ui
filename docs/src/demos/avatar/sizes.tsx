import { Avatar, AvatarFallback } from "selenium-ui"

export default function AvatarSizes() {
  return (
    <>
      <Avatar size="sm">
        <AvatarFallback>sm</AvatarFallback>
      </Avatar>
      <Avatar size="md">
        <AvatarFallback>md</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>lg</AvatarFallback>
      </Avatar>
    </>
  )
}
