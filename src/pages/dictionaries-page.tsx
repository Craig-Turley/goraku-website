import { Download } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { dictionaries, dictionaryLanguages } from "@/lib/dictionaries"
import { MarkdownContent } from "@/components/markdown-content"
import { GithubIcon } from "@/components/github-icon"
import { ScreenshotPhone } from "@/components/screenshot-phone"
import { screenshots } from "@/lib/screenshots"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function DictionariesPage() {
  // leaving this here for a potential search later once more dictionaries are added
  const languages = Object.entries(dictionaryLanguages).filter(([code]) =>
    dictionaries.some((dictionary) => dictionary.language === code)
  )
  const filteredDictionaries = dictionaries.filter((dictionary) => dictionary)

  const groups = languages
    .map(([code, details]) => ({
      code,
      ...details,
      dictionaries: filteredDictionaries.filter(
        (dictionary) => dictionary.language === code
      ),
    }))
    .filter((group) => group.dictionaries.length > 0)

  return (
    <main
      id="main"
      className="min-h-[calc(100svh-12rem)] pt-10 pb-16"
      tabIndex={-1}
    >
      <section className="max-w-2xl py-8" aria-labelledby="dictionaries-title">
        <div className="flex items-baseline gap-2">
          <h1
            className="text-4xl leading-tight font-semibold tracking-tighter md:text-5xl"
            id="dictionaries-title"
          >
            Dictionaries
          </h1>
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href="https://github.com/Craig-Turley/goraku-dictionaries"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Goraku dictionaries on GitHub (opens in a new tab)"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                />
              }
            >
              <GithubIcon className="size-5" />
            </TooltipTrigger>
            <TooltipContent>View on GitHub</TooltipContent>
          </Tooltip>
        </div>
      </section>

      <section aria-label="Dictionary downloads">
        {groups.map((group) => (
          <section
            className="[&+section]:mt-7"
            key={group.code}
            aria-labelledby={`language-${group.code}`}
          >
            <div className="mb-2.5 flex items-center justify-between gap-4">
              <h2
                className="flex items-center gap-2 text-sm font-semibold"
                id={`language-${group.code}`}
              >
                {group.name}{" "}
                <span
                  className="text-xs font-normal text-muted-foreground"
                  lang={group.code}
                >
                  {group.nativeName}
                </span>
              </h2>
              <span className="text-xs text-muted-foreground">
                {group.dictionaries.length}{" "}
                {group.dictionaries.length === 1
                  ? "dictionary"
                  : "dictionaries"}
              </span>
            </div>
            <ul className="overflow-hidden rounded-xl border bg-surface-elevated">
              {group.dictionaries.map((dictionary) => (
                <li
                  className="grid grid-cols-1 items-start gap-x-3 gap-y-2 p-3.5 not-first:border-t sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-y-0 sm:px-5 sm:py-4"
                  key={dictionary.id}
                >
                  <div className="min-w-0">
                    <h3 className="text-sm leading-normal font-medium">
                      {dictionary.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {dictionary.description}
                    </p>
                  </div>
                  {dictionary.license && (
                    <Accordion className="col-span-full row-start-3 sm:row-start-2 sm:mt-2">
                      <AccordionItem value="license">
                        <AccordionTrigger className="min-h-7 w-fit flex-none items-center justify-start gap-1 py-0 text-xs font-normal text-muted-foreground hover:text-primary hover:no-underline">
                          <span>
                            License
                            <span className="sr-only">
                              {" "}
                              for {dictionary.name}
                            </span>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-0 [&_p:not(:last-child)]:mb-0">
                          <div className="mt-1 rounded-r-md border-l-2 bg-background px-3.5 py-3">
                            <MarkdownContent
                              variant="compact"
                              className="mt-1.5"
                            >
                              {dictionary.license}
                            </MarkdownContent>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  )}
                  {dictionary.downloadUrl ? (
                    <a
                      className={cn(
                        buttonVariants({
                          variant: "outline",
                          size: "default",
                          className:
                            "col-start-1 row-start-2 justify-self-start text-xs sm:col-start-2 sm:row-start-1",
                        })
                      )}
                      href={dictionary.downloadUrl}
                      download
                      aria-label={`Download ${dictionary.name}`}
                    >
                      <Download size={14} /> Download
                    </a>
                  ) : (
                    <Badge
                      variant="secondary"
                      className="col-start-1 row-start-2 justify-self-start sm:col-start-2 sm:row-start-1"
                    >
                      Coming soon
                    </Badge>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <section
        className="mt-9 grid grid-cols-1 items-center gap-8 border-t pt-8 md:mt-14 md:grid-cols-2 md:gap-14 md:pt-12"
        aria-labelledby="dictionary-install-title"
      >
        <div className="md:max-w-md">
          <h2
            className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl"
            id="dictionary-install-title"
          >
            How to install
          </h2>
          <ol className="mt-8 list-none [&_h3]:text-base [&_h3]:leading-relaxed [&_h3]:font-medium [&_p]:mt-1.5 [&_p]:text-sm [&_p]:leading-loose [&_p]:text-pretty [&_p]:text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground">
            <li className="flex items-start gap-4">
              <span
                className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-muted text-xs font-semibold text-primary"
                aria-hidden="true"
              >
                01
              </span>
              <div>
                <h3>Download your dictionary</h3>
                <p>
                  Choose a dictionary from the list above and download its ZIP
                  file to your phone. Keep it as a ZIP—there’s no need to
                  extract it.
                </p>
              </div>
            </li>
            <li className="mt-6 flex items-start gap-4">
              <span
                className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-muted text-xs font-semibold text-primary"
                aria-hidden="true"
              >
                02
              </span>
              <div>
                <h3>Import it into Goraku</h3>
                <p>
                  Open the <strong>Dictionaries</strong> screen in Goraku and
                  tap the <strong>+</strong> button. Select the downloaded ZIP
                  file and wait for the import to finish.
                </p>
              </div>
            </li>
          </ol>
        </div>
        <ScreenshotPhone
          {...screenshots.dictionaryInstall}
          label="Dictionary installation"
          placeholderText="Walkthrough GIF coming soon"
        />
      </section>
    </main>
  )
}
