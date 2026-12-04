import { GradientShimmer } from "selenium-ui"

export default function GradientShimmerHero() {
  return (
    <div className="relative h-56 w-full overflow-hidden rounded-card">
      <GradientShimmer className="absolute inset-0" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-1 text-center">
        <span className="text-[24px] font-semibold text-primary">Welcome back</span>
        <span className="text-[15px] text-secondary">Content layered over the shimmer.</span>
      </div>
    </div>
  )
}
