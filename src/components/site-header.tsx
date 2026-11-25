import { ArrowDown, Moon, Sun } from "lucide-react"
import { Link, NavLink, useLocation } from "react-router"

import { DiscordIcon } from "@/components/discord-icon"
import { PageSubnav } from "@/components/page-subnav"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { PageSection } from "@/lib/page-navigation"

type SiteHeaderProps = {
  sections?: PageSection[]
}

export function SiteHeader({ sections }: SiteHeaderProps) {
  const { setTheme } = useTheme()
  const { pathname } = useLocation()

  function toggleTheme() {
    setTheme(
      document.documentElement.classList.contains("dark") ? "light" : "dark"
    )
  }

  return (
    <header className="sticky top-0 z-30 bg-background">
      <div className="flex min-h-20 items-center justify-between gap-4 border-b py-5 md:h-28 md:gap-6 md:py-0">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-3 md:gap-x-8 lg:gap-x-10">
          <Link
            to="/"
            className="flex items-center text-2xl font-bold tracking-tighter md:text-3xl"
            aria-label="Goraku home"
          >
            <span
              className="mr-3 grid size-8 place-items-center rounded-xl bg-primary text-xl tracking-normal text-white md:size-9 md:text-2xl"
              lang="ja"
            >
              楽
            </span>
            goraku<span className="text-primary">.</span>
          </Link>
          <nav
            className="flex flex-wrap items-baseline gap-4 sm:gap-6"
            aria-label="Main navigation"
          >
            <NavLink
              to="/dictionaries"
              className="text-xs font-medium text-muted-foreground hover:text-primary aria-[current=page]:text-primary"
            >
              Dictionaries
            </NavLink>
            <NavLink
              to="/setup"
              className="text-xs font-medium text-muted-foreground hover:text-primary aria-[current=page]:text-primary"
            >
              Setup
            </NavLink>
            <NavLink
              to="/whats-next"
              className="text-xs font-medium text-muted-foreground hover:text-primary aria-[current=page]:text-primary"
            >
              What’s Next?
            </NavLink>
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-1 md:gap-2">
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href="https://discord.gg/zuAEPWR64P"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Join Goraku on Discord (opens in a new tab)"
                  className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                />
              }
            >
              <DiscordIcon className="size-5" />
            </TooltipTrigger>
            <TooltipContent side="bottom">Join our Discord</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  aria-label="Toggle light and dark theme"
                  className="text-muted-foreground"
                />
              }
            >
              <Sun className="hidden dark:block" />
              <Moon className="dark:hidden" />
            </TooltipTrigger>
            <TooltipContent side="bottom">
              Toggle light and dark theme
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
      {sections && <PageSubnav key={pathname} sections={sections} />}
    </header>
  )
}
