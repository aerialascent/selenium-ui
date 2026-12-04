import { lazy, Suspense, useEffect, useState, type ComponentType } from "react"
import { Skeleton, Tabs, TabsList, TabsPanel, TabsTab, cn } from "selenium-ui"
import { CodeBlock } from "./code-block"

const modules = import.meta.glob<{ default: ComponentType }>("../demos/**/*.tsx")
const sources = import.meta.glob<string>("../demos/**/*.tsx", { query: "?raw", import: "default" })

const cache = new Map<string, ComponentType>()

function demoComponent(name: string) {
  const key = `../demos/${name}.tsx`
  let component = cache.get(key)
  if (!component) {
    const load = modules[key]
    component = lazy(
      load ?? (() => Promise.resolve({ default: () => <p className="text-danger">Missing demo “{name}”.</p> }))
    )
    cache.set(key, component)
  }
  return component
}

function useSource(name: string) {
  const [source, setSource] = useState<{ name: string; code: string } | null>(null)
  useEffect(() => {
    let cancelled = false
    const load = sources[`../demos/${name}.tsx`]
    void load?.().then((code) => {
      if (!cancelled) setSource({ name, code })
    })
    return () => {
      cancelled = true
    }
  }, [name])
  return source?.name === name ? source.code : null
}

type PreviewProps = {
  /** Path under `docs/src/demos`, without extension: `switch/states`. */
  name: string
  /** Fixed height for the preview area, e.g. `"h-[420px]"`. */
  height?: string
  /** Align content to the top-left instead of centering it. */
  start?: boolean
  className?: string
}

/** Renders a demo file live, with its own source on a second tab. */
export function Preview({ name, height, start = false, className }: PreviewProps) {
  const Demo = demoComponent(name)
  const code = useSource(name)

  return (
    <Tabs defaultValue="preview" className="my-5 overflow-hidden rounded-card border-[1.5px] border-elevated-10">
      <div className="flex items-center border-b-[1.5px] border-elevated-10 bg-elevated-5 px-2 py-1.5">
        <TabsList>
          <TabsTab value="preview">Preview</TabsTab>
          <TabsTab value="code">Code</TabsTab>
        </TabsList>
      </div>
      <TabsPanel value="preview" className="pt-0 !outline-none">
        <div
          className={cn(
            "flex min-h-[220px] w-full justify-center overflow-x-auto p-6 sm:p-10",
            start ? "items-start" : "items-center",
            height,
            className
          )}
        >
          <div className={cn("flex w-full flex-wrap gap-3", start ? "items-start justify-start" : "items-center justify-center")}>
            <Suspense fallback={<Skeleton className="h-10 w-40" />}>
              <Demo />
            </Suspense>
          </div>
        </div>
      </TabsPanel>
      <TabsPanel value="code" className="pt-0 !outline-none">
        {code ? <CodeBlock code={code} bare className="my-0" /> : <Skeleton className="m-4 h-32" />}
      </TabsPanel>
    </Tabs>
  )
}
