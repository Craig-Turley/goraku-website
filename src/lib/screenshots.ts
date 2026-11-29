type Screenshot = {
  src: string | null
  alt: string
  mediaType?: "image" | "video"
  poster?: string
}

// Put images or videos in public/screenshots/ and set src to their public URL.
// Video file extensions are detected automatically; use mediaType for extensionless URLs.
// Leave src null to show the phone placeholder. Media is displayed without cropping.
export const screenshots: Record<
  "hero" | "popup" | "anki" | "dictionaries" | "dictionaryInstall",
  Screenshot
> = {
  hero: {
    src: "/cta_optimized.mp4",
    alt: "Goraku running on a phone",
  },
  popup: {
    src: "/popup.png",
    alt: "Goraku displaying popup definitions for a scanned word",
  },
  anki: {
    src: "/anki_export.png",
    alt: "Creating a custom flashcard in Goraku to send to Anki",
  },
  dictionaries: {
    src: "/custom_dictionaries.png",
    alt: "The custom dictionary library in Goraku",
  },
  dictionaryInstall: {
    src: "/dictionary_download.gif",
    alt: "Walkthrough of downloading a dictionary ZIP and importing it in Goraku using the plus button on the Dictionaries screen",
  },
}
