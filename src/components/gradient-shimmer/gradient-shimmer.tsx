import * as React from "react"
import { cn } from "../../lib/cx"
import * as Engine from "./engine"

export type GradientShimmerProps = {
  intro?: boolean
  background?: boolean
  className?: string
}

export type GradientShimmerHandle = {
  intro(): void
  emphasize(): void
}

const canvasClasses =
  "z-0 block h-full w-full opacity-0 pointer-events-none [image-rendering:pixelated] transition-opacity duration-300 motion-reduce:duration-[1ms]"

type Playback = Engine.GradientShimmerControls & {
  applyResize(): void
  scheduleResize(): void
  scheduleColorRead(): void
  setOnScreen(onScreen: boolean): void
  applyMotionPreference(): void
  stop(): void
}

function createPlayback(
  renderer: Engine.GradientShimmerRenderer,
  reducedMotionQuery: MediaQueryList
): Playback {
  let animationFrame: number | null = null
  let refreshFrame: number | null = null
  let introAnimation: Engine.IntroAnimation | null = null
  let speedUpAnimation: Engine.WaveSpeedUpAnimation | null = null
  let wavePhase = Engine.getRandomWavePhase()
  let secondaryWavePhase = -wavePhase * 0.7
  let lastFrameTime: number | null = null
  let onScreen = true

  const cancelRefresh = () => {
    if (refreshFrame === null) return
    cancelAnimationFrame(refreshFrame)
    refreshFrame = null
  }

  const cancelAnimation = () => {
    if (animationFrame === null) return
    cancelAnimationFrame(animationFrame)
    animationFrame = null
  }

  const drawFrame = (time: number) => {
    const reducedMotion = reducedMotionQuery.matches
    const deltaSeconds =
      reducedMotion || lastFrameTime === null ? 0 : Math.min((time - lastFrameTime) / 1000, 0.064)
    const speedUpState = Engine.updateSpeedUpAnimation(time, speedUpAnimation)
    const activeIntroAnimation = reducedMotion ? null : introAnimation

    lastFrameTime = reducedMotion ? null : time
    speedUpAnimation = reducedMotion ? null : speedUpState.animation

    if (!reducedMotion) {
      wavePhase += Engine.IDLE_WAVE.speed * speedUpState.multiplier * deltaSeconds
      secondaryWavePhase += Engine.IDLE_WAVE.secondarySpeed * speedUpState.multiplier * deltaSeconds
    }

    renderer.render({
      time,
      wavePhase,
      secondaryWavePhase,
      introStartedAt: activeIntroAnimation?.startedAt ?? null,
      shineProgress: reducedMotion ? 0 : speedUpState.shineProgress
    })

    if (Engine.isIntroComplete(time, introAnimation, renderer.getStripeCount())) {
      introAnimation = null
    }
  }

  const requestAnimation = () => {
    if (animationFrame !== null || reducedMotionQuery.matches || !onScreen) return
    animationFrame = requestAnimationFrame(draw)
  }

  function draw(time: number) {
    animationFrame = null
    drawFrame(time)
    requestAnimation()
  }

  const resumeAnimation = () => {
    lastFrameTime = null
    requestAnimation()
  }

  const scheduleRefresh = (refresh: () => void) => {
    cancelRefresh()
    refreshFrame = requestAnimationFrame((time) => {
      refresh()
      drawFrame(time)
    })
  }

  const applyResize = () => {
    renderer.resize()
    renderer.readColors()
  }

  return {
    intro() {
      if (reducedMotionQuery.matches) return
      introAnimation = { startedAt: performance.now() }
    },
    emphasize() {
      if (reducedMotionQuery.matches) return
      speedUpAnimation = Engine.triggerSpeedUpAnimation(performance.now(), speedUpAnimation)
    },
    applyResize() {
      applyResize()
      drawFrame(performance.now())
    },
    scheduleResize: () => scheduleRefresh(applyResize),
    scheduleColorRead: () => scheduleRefresh(renderer.readColors),
    setOnScreen(next) {
      onScreen = next
      if (next) resumeAnimation()
      else cancelAnimation()
    },
    applyMotionPreference() {
      if (reducedMotionQuery.matches) {
        introAnimation = null
        speedUpAnimation = null
        cancelAnimation()
        drawFrame(performance.now())
        return
      }
      resumeAnimation()
    },
    stop() {
      cancelAnimation()
      cancelRefresh()
    }
  }
}

function observeEnvironment(
  canvas: HTMLCanvasElement,
  playback: Playback,
  reducedMotionQuery: MediaQueryList
) {
  const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)")

  const resizeObserver = new ResizeObserver(playback.scheduleResize)
  resizeObserver.observe(canvas)

  const intersectionObserver = new IntersectionObserver(([entry]) => {
    playback.setOnScreen(entry?.isIntersecting ?? true)
  })
  intersectionObserver.observe(canvas)

  const themeObserver = new MutationObserver(playback.scheduleColorRead)
  themeObserver.observe(document.documentElement, { attributes: true })

  colorSchemeQuery.addEventListener("change", playback.scheduleColorRead)
  reducedMotionQuery.addEventListener("change", playback.applyMotionPreference)

  return () => {
    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    themeObserver.disconnect()
    colorSchemeQuery.removeEventListener("change", playback.scheduleColorRead)
    reducedMotionQuery.removeEventListener("change", playback.applyMotionPreference)
  }
}

function useGradientShimmer(intro: boolean | undefined) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const controlsRef = React.useRef<Engine.GradientShimmerControls | null>(null)
  const introRef = React.useRef(intro)
  const [hasStaticFallback, setHasStaticFallback] = React.useState(false)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = Engine.createGradientShimmerRenderer(canvas)

    if (!renderer) {
      setHasStaticFallback(true)
      setVisible(true)
      return () => {
        setHasStaticFallback(false)
        setVisible(false)
      }
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const playback = createPlayback(renderer, reducedMotionQuery)

    playback.applyResize()
    if (introRef.current !== false) playback.intro()

    const revealFrame = requestAnimationFrame(() => setVisible(true))
    controlsRef.current = playback

    const unobserve = observeEnvironment(canvas, playback, reducedMotionQuery)
    playback.applyMotionPreference()

    return () => {
      if (controlsRef.current === playback) controlsRef.current = null
      setVisible(false)
      cancelAnimationFrame(revealFrame)
      playback.stop()
      unobserve()
      renderer.dispose()
    }
  }, [])

  return { canvasRef, controlsRef, hasStaticFallback, visible }
}

export const GradientShimmer = React.forwardRef<GradientShimmerHandle, GradientShimmerProps>(
  function GradientShimmer({ intro, background, className }, ref) {
    const { canvasRef, controlsRef, hasStaticFallback, visible } = useGradientShimmer(intro)

    React.useImperativeHandle(
      ref,
      () => ({
        intro: () => controlsRef.current?.intro(),
        emphasize: () => controlsRef.current?.emphasize()
      }),
      [controlsRef]
    )

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          canvasClasses,
          visible && "opacity-100",
          hasStaticFallback && "bg-[image:var(--sl-intro-gradient)]",
          background && "fixed top-0 left-0 h-screen w-screen",
          className
        )}
      />
    )
  }
)
