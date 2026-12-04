import { useEffect, useState } from "react"
import { Button, CopyIcon, cn } from "selenium-ui"
import { highlight } from "../lib/highlight"

type CodeBlockProps = {
  code: string
  lang?: string
  /** File name shown in a header bar. */
  title?: string
  className?: string
  /** Drop the border and radius, for embedding inside another frame. */
  bare?: boolean
}

export function useCopy() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(timer)
  }, [copied])
  return [
    copied,
    (text: string) => {
      void navigator.clipboard.writeText(text).then(() => setCopied(true))
    },
  ] as const
}

export function CodeBlock({ code, lang = "tsx", title, className, bare = false }: CodeBlockProps) {
  const source = code.replace(/\n$/, "")
  const [html, setHtml] = useState<{ source: string; lang: string; html: string } | null>(null)
  const [copied, copy] = useCopy()

  useEffect(() => {
    let cancelled = false
    void highlight(source, lang).then((result) => {
      if (!cancelled && result) setHtml({ source, lang, html: result })
    })
    return () => {
      cancelled = true
    }
  }, [source, lang])

  const ready = html && html.source === source && html.lang === lang

  const single = !title && !source.includes("\n")
  const copyButton = (
    <Button
      circle
      transparent
      aria-label={copied ? "Copied" : "Copy code"}
      onClick={() => copy(source)}
      className="size-8 flex-none text-secondary hover:text-primary"
    >
      <CopyIcon check={copied} />
    </Button>
  )
  const body = ready ? (
    <div className="docs-code min-w-0 flex-1" dangerouslySetInnerHTML={{ __html: html.html }} />
  ) : (
    <div className="docs-code min-w-0 flex-1">
      <pre className="shiki">
        <code>{source}</code>
      </pre>
    </div>
  )

  if (bare) {
    // Inside another frame (the Preview "Code" tab): no caption bar, the copy button floats on a solid chip.
    return (
      <figure className={cn("relative my-0 overflow-hidden bg-elevated-5", className)}>
        <div className="absolute end-2 top-2 z-10 rounded-full bg-elevated-10 backdrop-blur-sm">{copyButton}</div>
        {body}
      </figure>
    )
  }

  return (
    <figure
      className={cn(
        "my-5 overflow-hidden bg-elevated-5",
        !bare && "rounded-card border-[1.5px] border-elevated-10",
        className
      )}
    >
      {single ? (
        <div className="flex items-center pe-2">
          {body}
          {copyButton}
        </div>
      ) : (
        <>
          <figcaption className="flex h-10 items-center justify-between gap-3 border-b-[1.5px] border-elevated-10 ps-4 pe-2">
            <span className={cn("text-[12.5px] text-tertiary", title ? "font-mono" : "tracking-wide uppercase")}>
              {title ?? lang}
            </span>
            {copyButton}
          </figcaption>
          {body}
        </>
      )}
    </figure>
  )
}
