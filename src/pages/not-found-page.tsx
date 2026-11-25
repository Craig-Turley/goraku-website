import { Link } from "react-router"
import { ArrowLeft } from "lucide-react"

export function NotFoundPage() {
  return (
    <main
      id="main"
      className="min-h-[calc(100svh-12rem)] pt-10 pb-16"
      tabIndex={-1}
    >
      <section className="max-w-2xl py-8" aria-labelledby="not-found-title">
        <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-widest text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary shadow-[0_0_0_4px_var(--primary-muted)]" />{" "}
          404 — PAGE NOT FOUND
        </div>
        <h1
          className="text-4xl leading-tight font-semibold tracking-tighter md:text-5xl"
          id="not-found-title"
        >
          A little lost?
        </h1>
        <p className="mt-3.5 max-w-lg text-sm leading-loose text-pretty text-muted-foreground">
          That page isn’t here. Let’s get you back to discovering new words.
        </p>
      </section>
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary"
      >
        <ArrowLeft size={14} /> Back to Goraku
      </Link>
    </main>
  )
}
