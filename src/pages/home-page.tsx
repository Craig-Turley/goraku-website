import { useState } from "react"
import {
  ArrowRight,
  AudioLines,
  BookOpen,
  Plus,
  Smartphone,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { downloadLinks } from "@/lib/downloads"
import { ScreenshotPhone } from "@/components/screenshot-phone"
import { screenshots } from "@/lib/screenshots"
import { Link } from "react-router"

function AppPreview() {
  return (
    <div className="relative isolate mx-auto mb-4 grid h-144 w-full max-w-md place-items-center md:mx-0 md:mb-0 md:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -z-20 size-112 rounded-full border border-primary/10 bg-[radial-gradient(circle,var(--primary-muted),transparent_69%)] after:absolute after:inset-8 after:rounded-full after:border after:border-dashed after:border-primary/10"
      />
      <span
        className="absolute top-15 -right-8 -z-10 rotate-9 font-serif text-[19rem] leading-none text-primary opacity-5"
        lang="ja"
        aria-hidden="true"
      >
        楽
      </span>
      <ScreenshotPhone
        {...screenshots.hero}
        label="Goraku in action"
        className="w-full"
      />
    </div>
  )
}

export function HomePage() {
  const [message, setMessage] = useState("")

  function download(platform: keyof typeof downloadLinks) {
    const url = downloadLinks[platform]
    if (url) {
      window.location.assign(url)
      return
    }
    setMessage(
      `${platform === "ios" ? "iOS" : "Android"} download link coming soon. Check back here for updates.`
    )
  }

  return (
    <main id="main" tabIndex={-1}>
      <div className="grid min-h-[min(48rem,calc(100svh-12rem))] grid-cols-1 items-center gap-8 pt-14 pb-12 md:grid-cols-[1.12fr_1fr] md:gap-2.5 lg:gap-7 lg:pt-15 2xl:gap-18">
        <section
          className="relative z-1 mx-auto w-full max-w-lg md:mx-0 md:max-w-none"
          aria-labelledby="hero-title"
        >
          <h1
            className="mb-7 text-5xl leading-none font-semibold tracking-tighter sm:text-6xl lg:text-7xl xl:text-8xl"
            id="hero-title"
          >
            Sentence Mining in the palm of your{" "}
            <span className="relative inline-block text-primary">
              hand.
              <svg
                className="absolute -bottom-2.5 left-0 h-4 w-[103%] fill-none stroke-primary stroke-2 opacity-50 [stroke-linecap:round]"
                viewBox="0 0 360 20"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M4 12 Q160 -3 355 9 M30 18 Q190 6 325 15" />
              </svg>
            </span>
          </h1>
          <p className="max-w-md text-sm leading-loose text-pretty text-muted-foreground lg:text-base">
            Goraku is a mobile sentence mining solution. Look up words on your
            phone and send them to Anki—without breaking your immersion.
          </p>
          <div className="mt-8" id="download">
            <div className="flex flex-col flex-wrap gap-2.5 sm:flex-row">
              <Button
                className="h-13 w-full gap-2.5 rounded-lg px-4 text-xs shadow-[0_5px_14px_var(--primary-muted)] sm:w-auto md:px-3 lg:px-4"
                onClick={() => download("ios")}
              >
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.1 12.8c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-2.9-1.6-1.2-.2-2.4.7-3 .7-.7 0-1.7-.7-2.8-.7-1.4 0-2.7.8-3.4 2-1.4 2.4-.4 5.9 1 7.9.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.6 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2.2-.8-2.2-2.9ZM15.1 6.8c.6-.8 1.1-1.9 1-3-.9 0-2 .6-2.7 1.4-.6.7-1.2 1.8-1 2.8 1 .1 2-.5 2.7-1.2Z" />
                </svg>
                <span>Download for iOS</span>
                <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="h-13 w-full gap-2.5 rounded-lg bg-transparent px-4 text-xs sm:w-auto md:px-3 lg:px-4"
                onClick={() => download("android")}
              >
                <Smartphone className="size-5" />
                <span>Get it for Android</span>
              </Button>
            </div>
            <p
              className="max-w-sm text-xs leading-relaxed text-primary not-empty:mt-3"
              role="status"
            >
              {message}
            </p>
          </div>
          <div className="mt-7 flex max-w-md flex-wrap gap-3 border-t pt-6 sm:gap-5 md:mt-9 md:gap-3 lg:gap-5">
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <BookOpen className="text-primary" size={15} /> Tap to look up
            </span>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <AudioLines className="text-primary" size={15} /> Learn in context
            </span>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <Plus className="text-primary" size={15} /> Send to Anki
            </span>
          </div>
        </section>
        <AppPreview />
      </div>

      <section
        className="border-t pt-10 pb-12 md:pt-16 md:pb-20"
        aria-labelledby="about-goraku-title"
      >
        <div className="mb-7 max-w-xl md:mb-10">
          <h2
            className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl"
            id="about-goraku-title"
          >
            What is Goraku?
          </h2>
          <p className="mt-4 text-sm leading-loose text-pretty text-muted-foreground">
            Similiar to many solutions on desktop, Goraku is a text scanning
            application that is meant to provide easy dictionary lookups in a
            learners target language. Any new words can be queued and directly
            exported to Anki using custom configurable flashcard models and
            templates.
          </p>
        </div>

        <div className="flex flex-col">
          <section
            className="grid grid-cols-1 items-center gap-8 border-t py-8 md:grid-cols-2 md:gap-14 md:py-14"
            aria-labelledby="popup-feature-title"
          >
            <div className="md:max-w-md">
              <h3
                className="text-2xl leading-snug font-medium tracking-tight text-balance md:max-w-sm md:text-3xl"
                id="popup-feature-title"
              >
                Definitions
              </h3>
              <p className="mt-3 text-sm leading-loose text-pretty text-muted-foreground">
                Scan a word and see its definitions in a popup
              </p>
            </div>
            <ScreenshotPhone {...screenshots.popup} label="Popup definitions" />
          </section>

          <section
            className="grid grid-cols-1 items-center gap-8 border-t py-8 md:grid-cols-2 md:gap-14 md:py-14"
            aria-labelledby="anki-feature-title"
          >
            <div className="md:col-start-2 md:row-start-1 md:max-w-md">
              <h3
                className="text-2xl leading-snug font-medium tracking-tight text-balance md:max-w-sm md:text-3xl"
                id="anki-feature-title"
              >
                Anki Integration
              </h3>
              <p className="mt-3 text-sm leading-loose text-pretty text-muted-foreground">
                Goraku aims to make Anki integration simple. The application
                owns all Anki related configurations including which deck you
                export to and configurable models. Cards can be queued and
                exported to Anki all on device without any extra setup.
              </p>
            </div>
            <ScreenshotPhone
              {...screenshots.anki}
              label="Anki card creation"
              className="md:col-start-1 md:row-start-1"
            />
          </section>

          <section
            className="grid grid-cols-1 items-center gap-8 border-t pt-8 md:grid-cols-2 md:gap-14 md:pt-14"
            aria-labelledby="dictionary-feature-title"
          >
            <div className="md:max-w-md">
              <h3
                className="text-2xl leading-snug font-medium tracking-tight text-balance md:max-w-sm md:text-3xl"
                id="dictionary-feature-title"
              >
                Custom Dictionaries
              </h3>
              <p className="mt-3 text-sm leading-loose text-pretty text-muted-foreground">
                Use custom dictionaries to shape your lookups around the way you
                learn, and construct flashcards that help each word stick.
                Currently, the selection is limited however there are plans to
                expand the list of what is available.
              </p>
              <Link
                to="/dictionaries"
                className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-primary hover:underline hover:underline-offset-4"
              >
                Explore dictionaries <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <ScreenshotPhone
              {...screenshots.dictionaries}
              label="Custom dictionaries"
            />
          </section>
        </div>
      </section>
    </main>
  )
}
