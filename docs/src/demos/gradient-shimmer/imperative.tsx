import { useRef } from "react"
import { Button, GradientShimmer, type GradientShimmerHandle } from "selenium-ui"

export default function GradientShimmerImperative() {
  const shimmer = useRef<GradientShimmerHandle>(null)

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="h-48 w-full overflow-hidden rounded-card">
        <GradientShimmer ref={shimmer} />
      </div>
      <div className="flex gap-2">
        <Button onClick={() => shimmer.current?.intro()}>Replay intro</Button>
        <Button onClick={() => shimmer.current?.emphasize()}>Emphasize</Button>
      </div>
    </div>
  )
}
