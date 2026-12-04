import { Children, isValidElement, type ComponentProps, type ReactNode } from "react"
import { Link } from "react-router"
import { Badge, Separator, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, cn } from "selenium-ui"
import { Callout } from "./callout"
import { CodeBlock } from "./code-block"
import { Preview } from "./preview"
import { PresetPreview } from "./preset-preview"
import { PropsTable } from "./props-table"

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(textOf).join("")
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
  return ""
}

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")

function Heading({ level, children, className }: { level: 2 | 3 | 4; children?: ReactNode; className: string }) {
  const id = slugify(textOf(children))
  const Tag = `h${level}` as const
  return (
    <Tag id={id} className={cn("group/heading scroll-mt-20 text-primary", className)}>
      <a href={`#${id}`} className="text-[length:inherit] leading-[inherit] text-inherit no-underline hover:underline" aria-label={`Link to ${textOf(children)}`}>
        {children}
      </a>
    </Tag>
  )
}

function Steps({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 ms-4 border-s-[1.5px] border-elevated-10 ps-8 [counter-reset:step] [&>h3]:relative [&>h3]:[counter-increment:step] [&>h3]:before:absolute [&>h3]:before:-start-[49px] [&>h3]:before:flex [&>h3]:before:size-8 [&>h3]:before:items-center [&>h3]:before:justify-center [&>h3]:before:rounded-full [&>h3]:before:bg-elevated-10 [&>h3]:before:text-[14px] [&>h3]:before:font-semibold [&>h3]:before:content-[counter(step)]">
      {children}
    </div>
  )
}

function Anchor({ href = "", children, ...rest }: ComponentProps<"a">) {
  const className =
    "font-semibold text-primary underline decoration-elevated-40 underline-offset-4 transition-colors hover:decoration-primary"
  if (href.startsWith("/")) return <Link to={href} className={className}>{children}</Link>
  if (href.startsWith("#")) return <a href={href} className={className} {...rest}>{children}</a>
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} {...rest}>
      {children}
    </a>
  )
}

function Pre({ children }: ComponentProps<"pre">) {
  const code = Children.toArray(children).find((child) => isValidElement<{ className?: string }>(child))
  if (!isValidElement<{ className?: string; children?: ReactNode }>(code)) return <pre>{children}</pre>
  const lang = /language-(\S+)/.exec(code.props.className ?? "")?.[1] ?? "tsx"
  return <CodeBlock code={textOf(code.props.children)} lang={lang} />
}

export const mdxComponents = {
  h1: ({ children }: ComponentProps<"h1">) => <h1 className="sl-title">{children}</h1>,
  h2: (props: ComponentProps<"h2">) => (
    <Heading level={2} className="mt-14 mb-4 border-b-[1.5px] border-elevated-10 pb-3 text-[26px] font-semibold tracking-[-0.02em] first:mt-0">
      {props.children}
    </Heading>
  ),
  h3: (props: ComponentProps<"h3">) => (
    <Heading level={3} className="mt-9 mb-3 text-[20px] font-semibold tracking-[-0.01em]">
      {props.children}
    </Heading>
  ),
  h4: (props: ComponentProps<"h4">) => (
    <Heading level={4} className="mt-7 mb-2 text-[16px] font-semibold">
      {props.children}
    </Heading>
  ),
  p: ({ className, ...rest }: ComponentProps<"p">) => (
    <p className={cn("my-4 text-[15.5px] leading-7 text-secondary", className)} {...rest} />
  ),
  a: Anchor,
  strong: ({ className, ...rest }: ComponentProps<"strong">) => <strong className={cn("font-semibold text-primary", className)} {...rest} />,
  ul: ({ className, ...rest }: ComponentProps<"ul">) => <ul className={cn("my-4 ms-6 list-disc space-y-2 marker:text-tertiary", className)} {...rest} />,
  ol: ({ className, ...rest }: ComponentProps<"ol">) => <ol className={cn("my-4 ms-6 list-decimal space-y-2 marker:text-tertiary", className)} {...rest} />,
  li: ({ className, ...rest }: ComponentProps<"li">) => <li className={cn("text-[15.5px] leading-7 text-secondary", className)} {...rest} />,
  code: ({ className, ...rest }: ComponentProps<"code">) => (
    <code
      className={cn(
        "rounded-md bg-elevated-10 px-[0.4em] py-[0.15em] font-mono text-[0.85em] font-medium text-primary",
        className
      )}
      {...rest}
    />
  ),
  pre: Pre,
  hr: () => <Separator className="my-10" />,
  blockquote: ({ children }: ComponentProps<"blockquote">) => <Callout>{children}</Callout>,
  table: ({ children }: ComponentProps<"table">) => (
    <div className="my-6 overflow-hidden rounded-card border-[1.5px] border-elevated-10">
      <Table>{children}</Table>
    </div>
  ),
  thead: TableHeader,
  tbody: TableBody,
  tr: TableRow,
  th: ({ className, ...rest }: ComponentProps<"th">) => <TableHead className={cn("text-[14px]", className)} {...rest} />,
  td: ({ className, ...rest }: ComponentProps<"td">) => <TableCell className={cn("align-top text-[14px] leading-6", className)} {...rest} />,
  Preview,
  PropsTable,
  PresetPreview,
  Callout,
  Steps,
  Badge,
}
