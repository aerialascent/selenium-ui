import { HoverCard, HoverCardContent, HoverCardTrigger, Link } from "selenium-ui"

export default function HoverCardDelay() {
  return (
    <HoverCard>
      <HoverCardTrigger delay={0} closeDelay={300} render={<Link href="#hover-card" />}>
        Instant open, slow close
      </HoverCardTrigger>
      <HoverCardContent align="start">
        <span className="sl-body">Opens immediately and lingers for 300ms after the pointer leaves.</span>
      </HoverCardContent>
    </HoverCard>
  )
}
