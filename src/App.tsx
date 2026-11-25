import { useEffect } from "react"
import {
  Outlet,
  ScrollRestoration,
  useLocation,
  useMatches,
} from "react-router"

import { SiteHeader } from "@/components/site-header"
import type { PageHandle } from "@/lib/page-navigation"

export function App() {
  const { pathname } = useLocation()
  const matches = useMatches()
  const handle = matches[matches.length - 1]?.handle as PageHandle | undefined

  useEffect(() => {
    document.title = handle?.title ?? "Goraku"
  }, [handle?.title])

  useEffect(() => {
    document.getElementById("main")?.focus({ preventScroll: true })
  }, [pathname])

  // the skip to content is for accessibility. it's hidden and only appears to screen readers
  return (
    <div className="mx-auto max-w-(--breakpoint-2xl) overflow-x-clip px-6 sm:px-10 lg:px-16 [&_[id]]:scroll-mt-56 md:[&_[id]]:scroll-mt-48 [&_a:focus-visible]:rounded-sm [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-6 [&_a:focus-visible]:outline-ring [&_main:focus]:ring-0 [&_main:focus]:outline-none">
      <a
        className="fixed -top-25 left-5 z-50 rounded-md bg-foreground px-4 py-2.5 text-background focus:top-3"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader sections={handle?.sections} />
      <Outlet />
      <footer className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-t py-6 text-xs text-muted-foreground md:py-0">
        <span>Less friction. More immersion.</span>
      </footer>
      <ScrollRestoration />
    </div>
  )
}

export default App
