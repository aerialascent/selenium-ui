import { copyFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"

// Static hosts (GitHub Pages, Netlify drop, S3) serve 404.html for unknown paths. Serving the SPA
// shell there makes deep links like /docs/components/switch load the app and let the router take over.
const dist = fileURLToPath(new URL("../dist/", import.meta.url))
await copyFile(`${dist}index.html`, `${dist}404.html`)
