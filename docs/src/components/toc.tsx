import { useEffect, useState } from "react"
import { cn } from "selenium-ui"

type Heading = { id: string; text: string; level: number }

export function Toc({ articleId }: { articleId: string }) {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState("")

  useEffect(() => {
    const article = document.getElementById(articleId)
    if (!article) return
    const collect = () => {
      const next = Array.from(article.querySelectorAll<HTMLElement>("h2[id], h3[id]")).map((node) => ({
        id: node.id,
        text: node.textContent ?? "",
        level: node.tagName === "H2" ? 2 : 3,
      }))
      setHeadings((current) => (current.map((h) => h.id).join() === next.map((h) => h.id).join() ? current : next))
    }
    collect()
    const observer = new MutationObserver(collect)
    observer.observe(article, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [articleId])

  useEffect(() => {
    if (headings.length === 0) return
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        const first = headings.find((heading) => visible.has(heading.id))
        if (first) setActive(first.id)
      },
      { rootMargin: "-72px 0px -70% 0px" }
    )
    for (const heading of headings) {
      const node = document.getElementById(heading.id)
      if (node) observer.observe(node)
    }
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav aria-label="On this page" className="sticky top-24 hidden max-h-[calc(100svh-8rem)] w-52 flex-none self-start overflow-y-auto xl:block">
      <p className="mb-3 text-[13px] font-semibold text-primary">On This Page</p>
      <ul className="flex flex-col gap-0.5 border-s-[1.5px] border-elevated-10">
        {headings.map((heading) => (
          <li key={heading.id} className="list-none">
            <a
              href={`#${heading.id}`}
              aria-current={active === heading.id ? "location" : undefined}
              className={cn(
                "-ms-[1.5px] block border-s-[1.5px] border-transparent py-1 text-[13px] leading-5 text-tertiary no-underline transition-colors hover:text-primary",
                heading.level === 3 ? "ps-6" : "ps-3",
                active === heading.id && "border-sl-blue text-primary"
              )}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
