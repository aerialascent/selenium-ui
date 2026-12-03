import { existsSync } from "node:fs"
import { cp, readdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..")
const dist = join(root, "dist")

await cp(join(root, "src", "styles.css"), join(dist, "styles.css"))
await cp(join(root, "src", "styles"), join(dist, "styles"), { recursive: true })

const specifier = /(\bfrom\s+|\bimport\s*\(\s*|\bimport\s+)(["'])(\.{1,2}\/[^"']+)\2/g

function withExtension(file, target) {
  const base = resolve(dirname(file), target)
  if (existsSync(`${base}.d.ts`)) return `${target}.js`
  if (existsSync(join(base, "index.d.ts"))) return `${target}/index.js`
  return target
}

async function declarationFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = join(dir, entry.name)
      if (entry.isDirectory()) return declarationFiles(path)
      return entry.name.endsWith(".d.ts") ? [path] : []
    })
  )
  return nested.flat()
}

for (const file of await declarationFiles(dist)) {
  const source = await readFile(file, "utf8")
  const rewritten = source.replace(
    specifier,
    (_, lead, quote, target) => `${lead}${quote}${withExtension(file, target)}${quote}`
  )
  if (rewritten !== source) await writeFile(file, rewritten)
}
