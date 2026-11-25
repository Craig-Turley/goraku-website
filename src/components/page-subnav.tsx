import { useEffect, useState } from "react"
import { ChevronRight } from "lucide-react"
import { Link, useLocation } from "react-router"

import { cn } from "@/lib/utils"
import type { PageSection } from "@/lib/page-navigation"

export function PageSubnav({ sections }: { sections: PageSection[] }) {
  const { pathname, hash } = useLocation()
  const [activeId, setActiveId] = useState<string | undefined>(sections[0]?.id)

  useEffect(() => {
    let frame: number | undefined

    function updateActiveSection() {
      frame = undefined
      const targets = sections.flatMap((section) => {
        const element = document.getElementById(section.id)
        return element ? [{ id: section.id, element }] : []
      })
      let current: string | undefined = targets[0]?.id

      for (const { id, element } of targets) {
        const offset =
          parseFloat(getComputedStyle(element).scrollMarginTop) || 0
        if (element.getBoundingClientRect().top <= offset + 1) current = id
      }

      // Short final sections may never reach the top of the viewport.
      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
      if (atBottom) current = targets.at(-1)?.id
      setActiveId(current)
    }

    function scheduleUpdate() {
      if (frame === undefined)
        frame = requestAnimationFrame(updateActiveSection)
    }

    scheduleUpdate()
    window.addEventListener("scroll", scheduleUpdate, { passive: true })
    window.addEventListener("resize", scheduleUpdate)
    const observer = new ResizeObserver(scheduleUpdate)
    const main = document.getElementById("main")
    if (main) observer.observe(main)

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame)
      window.removeEventListener("scroll", scheduleUpdate)
      window.removeEventListener("resize", scheduleUpdate)
      observer.disconnect()
    }
  }, [sections, pathname, hash])

  return (
    <nav aria-label="Page sections" className="overflow-x-auto">
      <ol className="flex min-w-max items-center gap-3 text-xs sm:gap-4">
        {sections.map((section, index) => (
          <li key={section.id} className="flex items-center gap-3 sm:gap-4">
            {index > 0 && (
              <ChevronRight
                className="size-3 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
            )}
            <Link
              to={`${pathname}#${section.id}`}
              aria-current={activeId === section.id ? "location" : undefined}
              className={cn(
                "inline-flex min-h-12 items-center py-3 font-medium whitespace-nowrap text-muted-foreground underline-offset-4 transition-colors hover:text-foreground",
                activeId === section.id && "text-foreground underline"
              )}
            >
              {section.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  )
}
