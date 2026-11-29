import { copyFile } from "node:fs/promises"

// GitHub Pages serves this app shell for paths that don't match a static file.
// React Router then renders the current URL without a redirect or hash routing.
await copyFile(
  new URL("../dist/index.html", import.meta.url),
  new URL("../dist/404.html", import.meta.url)
)
