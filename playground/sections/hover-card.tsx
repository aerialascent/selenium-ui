import { Avatar, AvatarFallback, HoverCard, HoverCardContent, HoverCardTrigger, Link } from "selenium-ui"
import { Example } from "../ui"

export function HoverCardSection() {
  return (
    <Example>
      <HoverCard>
        <HoverCardTrigger render={<Link href="#hover-card" />}>@selenium</HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>SE</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <span className="sl-subheading">@selenium</span>
              <span className="sl-body">A React component library built on Base UI. Hover previews, no click needed.</span>
              <span className="text-[13px] text-tertiary">Joined December 2026</span>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </Example>
  )
}
