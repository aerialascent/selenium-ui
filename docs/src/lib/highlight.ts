import { createHighlighterCore, type HighlighterCore } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"

const langs = {
  tsx: () => import("@shikijs/langs/tsx"),
  ts: () => import("@shikijs/langs/ts"),
  jsx: () => import("@shikijs/langs/jsx"),
  css: () => import("@shikijs/langs/css"),
  bash: () => import("@shikijs/langs/bash"),
  json: () => import("@shikijs/langs/json"),
  html: () => import("@shikijs/langs/html"),
  diff: () => import("@shikijs/langs/diff"),
}

const aliases: Record<string, keyof typeof langs> = { js: "jsx", javascript: "jsx", typescript: "ts", sh: "bash", shell: "bash" }

let highlighter: Promise<HighlighterCore> | undefined

function load() {
  highlighter ??= createHighlighterCore({
    themes: [import("@shikijs/themes/github-light"), import("@shikijs/themes/github-dark")],
    langs: Object.values(langs).map((loader) => loader()),
    engine: createJavaScriptRegexEngine(),
  })
  return highlighter
}

export async function highlight(code: string, lang: string) {
  const resolved = lang in langs ? lang : aliases[lang]
  if (!resolved) return null
  const instance = await load()
  return instance.codeToHtml(code, {
    lang: resolved,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  })
}
