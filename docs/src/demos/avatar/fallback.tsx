import { Avatar, AvatarFallback, AvatarImage } from "selenium-ui"

export default function AvatarFallbackDemo() {
  return (
    <>
      <Avatar>
        <AvatarImage src="/does-not-exist.png" alt="" />
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>CD</AvatarFallback>
      </Avatar>
    </>
  )
}
