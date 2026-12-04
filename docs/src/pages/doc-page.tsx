import { lazy, Suspense, useEffect, type ComponentType } from "react"
import { Link, useLocation } from "react-router"
import { Button, IconArrowLeft, IconArrowRight, IconExternalLink, Skeleton } from "selenium-ui"
import { mdxComponents } from "../components/mdx"
import { Toc } from "../components/toc"
import { contentKey, findDoc, type DocEntry } from "../lib/nav"
import { NotFound } from "./not-found"

type MdxModule = { default: ComponentType<{ components?: typeof mdxComponents }> }
const loaders = import.meta.glob<MdxModule>("../content/**/*.mdx")
const cache = new Map<string, ComponentType<{ components?: typeof mdxComponents }>>()

function contentFor(path: string) {
  const key = contentKey(path).replace("./", "../")
  let component = cache.get(key)
  if (!component) {
    const load = loaders[key]
    component = lazy(
      load ??
        (() =>
          Promise.resolve({
            default: () => <p className="text-secondary">This page has no content yet.</p>,
          }))
    )
    cache.set(key, component)
  }
  return component
}

const REPO = "https://github.com/aerialascent/selenium-ui"
const ARTICLE_ID = "doc-article"

function Header({ entry }: { entry: DocEntry }) {
  return (
    <header className="mb-10 flex flex-col gap-3">
      <p className="text-[14px] text-tertiary">{entry.group}</p>
      <h1 className="sl-display text-[40px] tracking-[-0.03em]">{entry.title}</h1>
      <p className="max-w-2xl text-[17px] leading-7 text-secondary">{entry.description}</p>
      {entry.baseUi ? (
        <div className="mt-1 flex gap-2">
          <Button
            render={<a href={`https://base-ui.com/react/components/${entry.baseUi}`} target="_blank" rel="noreferrer" />}
            nativeButton={false}
            className="h-8 px-3 text-[13px]"
          >
            Base UI docs <IconExternalLink className="size-3.5" />
          </Button>
        </div>
      ) : null}
    </header>
  )
}

export function DocPage() {
  const { pathname } = useLocation()
  const doc = findDoc(pathname)

  useEffect(() => {
    if (!doc) return
    document.title = `${doc.entry.title} · selenium-ui`
    if (!location.hash) window.scrollTo({ top: 0 })
  }, [doc, pathname])

  // Hash targets render after the lazy MDX resolves, so scroll once the heading exists.
  useEffect(() => {
    if (!location.hash) return
    const id = decodeURIComponent(location.hash.slice(1))
    const article = document.getElementById(ARTICLE_ID)
    if (!article) return
    const scroll = () => document.getElementById(id)?.scrollIntoView()
    scroll()
    const observer = new MutationObserver(() => {
      if (document.getElementById(id)) {
        scroll()
        observer.disconnect()
      }
    })
    observer.observe(article, { childList: true, subtree: true })
    const timer = setTimeout(() => observer.disconnect(), 3000)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [pathname])

  if (!doc) return <NotFound />

  const Content = contentFor(doc.entry.path)
  const editPath = contentKey(doc.entry.path).replace("./", "docs/src/")

  return (
    <div className="flex w-full justify-center gap-10 px-5 py-10 sm:px-8 lg:px-12">
      <article id={ARTICLE_ID} className="min-w-0 max-w-3xl flex-1">
        <Header entry={doc.entry} />
        <Suspense
          fallback={
            <div className="flex flex-col gap-4">
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          }
        >
          <Content components={mdxComponents} />
        </Suspense>
        <footer className="mt-16 flex flex-col gap-6 border-t-[1.5px] border-elevated-10 pt-6">
          <a
            href={`${REPO}/edit/main/${editPath}`}
            target="_blank"
            rel="noreferrer"
            className="w-fit text-[14px] text-tertiary underline-offset-4 hover:text-primary hover:underline"
          >
            Edit this page on GitHub
          </a>
          <div className="flex items-center justify-between gap-3">
            {doc.previous ? (
              <Button render={<Link to={doc.previous.path} />} nativeButton={false}>
                <IconArrowLeft className="size-4" /> {doc.previous.title}
              </Button>
            ) : (
              <span />
            )}
            {doc.next ? (
              <Button render={<Link to={doc.next.path} />} nativeButton={false}>
                {doc.next.title} <IconArrowRight className="size-4" />
              </Button>
            ) : null}
          </div>
        </footer>
      </article>
      <Toc articleId={ARTICLE_ID} />
    </div>
  )
}
