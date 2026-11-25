import { Link } from "react-router"
import { ArrowRight } from "lucide-react"

import { MarkdownContent } from "@/components/markdown-content"
import { setupSections } from "@/lib/setup-guide"

export function SetupPage() {
  return (
    <main
      id="main"
      className="mx-auto min-h-[calc(100svh-12rem)] w-full max-w-3xl pt-10 pb-16"
      tabIndex={-1}
    >
      <header className="flex max-w-2xl flex-col gap-4 py-8">
        <h1 className="text-4xl leading-tight font-semibold tracking-tighter md:text-5xl">
          Setup
        </h1>
        <p className="text-sm leading-loose text-pretty text-muted-foreground">
          This is a rough overview of how to setup models and how Anki organizes
          and creates flashcards. For more information, please visit{" "}
          <a
            className="text-accent-foreground underline"
            href="https://docs.ankiweb.net"
            target="_blank"
          >
            Anki's official website
          </a>
          .
        </p>
        <p className="text-[10px] text-pretty text-muted-foreground">
          (Goraku is an independent application and is not affiliated with or
          endorsed by the Anki project. That would be cool, though)
        </p>
      </header>

      <div className="flex max-w-3xl min-w-0 flex-col gap-y-8">
        {setupSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="border-t py-8 first:border-t-0 first:pt-0"
            aria-labelledby={`${section.id}-title`}
          >
            <h2
              id={`${section.id}-title`}
              className="text-2xl leading-snug font-medium tracking-tight"
            >
              {section.title}
            </h2>
            <MarkdownContent preserveLineBreaks className="mt-4">
              {section.content}
            </MarkdownContent>
          </section>
        ))}
        <aside className="mt-4 border-t pt-6">
          <p className="text-sm text-muted-foreground">
            Ready to start looking up words?
          </p>
          <Link
            to="/dictionaries"
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline hover:underline-offset-4"
          >
            Explore dictionaries{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </main>
  )
}
