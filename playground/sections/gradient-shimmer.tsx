import { useRef, type ComponentRef } from "react"
import { Button, GradientShimmer } from "selenium-ui"
import { Example } from "../ui"

export function GradientShimmerSection() {
  const shimmerRef = useRef<ComponentRef<typeof GradientShimmer>>(null)

  return (
    <>
      <Example label="intro and emphasize" flush className="h-80">
        <GradientShimmer ref={shimmerRef} />
      </Example>
      <Example>
        <Button onClick={() => shimmerRef.current?.intro()}>Replay intro</Button>
        <Button onClick={() => shimmerRef.current?.emphasize()}>Emphasize</Button>
      </Example>
      <Example label="without intro" flush className="h-40">
        <GradientShimmer intro={false} />
      </Example>
    </>
  )
}
