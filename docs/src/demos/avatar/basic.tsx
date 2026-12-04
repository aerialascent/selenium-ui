import { Avatar, AvatarFallback, AvatarImage } from "selenium-ui"

export default function AvatarBasic() {
  return (
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Sample user" />
      <AvatarFallback>SU</AvatarFallback>
    </Avatar>
  )
}
