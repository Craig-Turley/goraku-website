# Official Goraku website

This is the repository for the official Goraku website

Currently using react + vite along with shadcn + tailwind.

## Deploying to goraku.app

GitHub Pages deploys the `dist/` build using `.github/workflows/deploy.yml`.
Push to `master` to deploy, or run **Deploy to GitHub Pages** manually from the
repository's Actions tab. The workflow uses Node.js 24, installs dependencies,
lints, builds, and uploads `dist/` as the Pages artifact.

In **Settings → Pages**, keep the source set to **GitHub Actions** and the custom
domain set to **goraku.app**. Enable **Enforce HTTPS** when the certificate is
ready. DNS and certificate provisioning are managed outside this repository.
`public/CNAME` records the domain in the build; the Pages custom-domain setting
still needs to be configured on GitHub.

### Clean URLs and direct links

The app uses browser-history routing. After every `npm run build`, the
`postbuild` script copies `dist/index.html` to `dist/404.html`. GitHub Pages
serves that app shell on direct visits and refreshes at `/setup`,
`/dictionaries`, and `/whats-next`, and React Router displays the correct page
without changing the URL. Unknown URLs display the app's not-found page.

This is a GitHub Pages fallback, not a server rewrite: direct non-root requests
still have an HTTP **404** status even when the app renders successfully. If
successful HTTP status codes are needed for search indexing, use a host with
SPA rewrites or generate static HTML for each route.

Vite's base path is `/` for the custom domain. Public media URLs also start with
`/` so they work on nested URLs, including URLs with a trailing slash.

### Local preview

```sh
npm ci
npm run build
npm run preview
```

Vite preview provides its own SPA fallback; a local refresh alone does not test
GitHub Pages' HTTP status behavior. The deployed artifact must contain
`index.html`, `404.html`, `CNAME`, and the generated assets.
