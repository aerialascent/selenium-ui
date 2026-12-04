import { fileURLToPath } from "node:url"
import mdx from "@mdx-js/rollup"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import remarkGfm from "remark-gfm"
import { defineConfig } from "vite"

const lib = (path: string) => fileURLToPath(new URL(`../src/${path}`, import.meta.url))

export default defineConfig({
  base: process.env.DOCS_BASE ?? "/",
  plugins: [
    { enforce: "pre", ...mdx({ remarkPlugins: [remarkGfm] }) },
    react({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
    tailwindcss(),
  ],
  resolve: {
    alias: [
      { find: /^selenium-ui$/, replacement: lib("index.ts") },
      { find: /^selenium-ui\/styles\.css$/, replacement: lib("styles.css") },
    ],
  },
  server: { port: 5174, strictPort: true },
})
