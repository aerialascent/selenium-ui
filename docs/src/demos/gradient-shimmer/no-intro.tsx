import { GradientShimmer } from "selenium-ui"

export default function GradientShimmerNoIntro() {
  return (
    <div className="h-40 w-full overflow-hidden rounded-card">
      <GradientShimmer intro={false} />
    </div>
  )
}
