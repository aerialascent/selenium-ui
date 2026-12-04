import { HoverCard, HoverCardContent, HoverCardTrigger, Link } from "selenium-ui"

const sides = ["top", "right", "bottom", "left"] as const

export default function HoverCardSides() {
  return (
    <div className="flex gap-6">
      {sides.map((side) => (
        <HoverCard key={side}>
          <HoverCardTrigger render={<Link href="#hover-card" />}>{side}</HoverCardTrigger>
          <HoverCardContent side={side}>
            <span className="sl-body">Opens on the {side} side.</span>
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  )
}
