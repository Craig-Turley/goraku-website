import { MarkdownContent } from "@/components/markdown-content"
import { communityFormUrl, whatsNextSections } from "@/lib/whats-next"

export function WhatsNextPage() {
  return (
    <main
      id="main"
      className="mx-auto min-h-[calc(100svh-12rem)] w-full max-w-3xl pt-10 pb-16"
      tabIndex={-1}
    >
      <header className="py-8">
        <h1 className="text-4xl leading-tight font-semibold tracking-tighter md:text-5xl">
          What’s Next?
        </h1>
      </header>

      {whatsNextSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="border-b py-8 first-of-type:pt-0"
          aria-labelledby={`${section.id}-title`}
        >
          <h2
            id={`${section.id}-title`}
            className="text-2xl leading-snug font-medium tracking-tight"
          >
            {section.title}
          </h2>
          {section.content.trim() ? (
            <MarkdownContent className="mt-4">
              {section.content}
            </MarkdownContent>
          ) : (
            <p className="mt-4 text-sm leading-loose text-muted-foreground">
              More to share soon.
            </p>
          )}
        </section>
      ))}

      <section
        id="community-form"
        className="flex flex-col gap-3 pt-8"
        aria-labelledby="community-form-title"
      >
        <h2
          id="community-form-title"
          className="text-2xl leading-snug font-medium tracking-tight"
        >
          Share your thoughts
        </h2>
        <p className="text-sm leading-relaxed font-bold text-foreground underline">
          Your email WILL NOT be used for marketing or collected for data
          selling purposes. This is purely to ensure that no one can hammer this
          form with gargabe responses
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          If the embedded form doesn’t load,{" "}
          <a
            href={communityFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2"
          >
            you can open it in a new tab
            <span className="sr-only"> (opens Google Forms)</span>
          </a>
          . (I'm sorry for the light mode flashbang)
        </p>
        <iframe
          src={`${communityFormUrl}?embedded=true`}
          title="Goraku community form"
          width="640"
          height="726"
          loading="lazy"
          className="mx-auto block w-full max-w-160 border-0"
        >
          Loading…
        </iframe>
      </section>
    </main>
  )
}
