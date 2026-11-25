import { Smartphone } from "lucide-react"
import { cn } from "@/lib/utils"

type ScreenshotPhoneProps = {
  src: string | null
  alt: string
  label: string
  placeholderText?: string
  className?: string
  mediaType?: "image" | "video"
  poster?: string
}

export function ScreenshotPhone({
  src,
  alt,
  label,
  placeholderText = "App screenshot coming soon",
  className,
  mediaType,
  poster,
}: ScreenshotPhoneProps) {
  const isVideo =
    mediaType === "video" ||
    (!mediaType && /\.(mp4|webm|ogv|mov|m4v)(?:[?#]|$)/i.test(src ?? ""))

  return (
    <figure
      className={cn(
        "relative isolate flex flex-col items-center gap-4 before:absolute before:inset-x-[-5%] before:top-[8%] before:bottom-[12%] before:-z-10 before:bg-[radial-gradient(ellipse,var(--primary-muted),transparent_70%)]",
        className
      )}
    >
      <div className="bg-background aspect-[9/19.5] w-full max-w-64 overflow-hidden rounded-4xl border-6 border-zinc-800 shadow-[0_22px_45px_-24px_#11132450]">
        {src && isVideo ? (
          <video
            key={src}
            className="block size-full bg-background object-contain"
            src={src}
            poster={poster}
            aria-label={alt}
            autoPlay
            muted
            playsInline
            loop
            disablePictureInPicture
            preload="metadata"
          >
            Your browser doesn’t support embedded video.{" "}
            <a href={src}>Open the video</a>.
          </video>
        ) : src ? (
          <img
            className="block size-full bg-background object-contain"
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="relative flex size-full flex-col items-center justify-center gap-3 bg-surface-elevated p-6 text-center after:pointer-events-none after:absolute after:inset-x-5 after:top-16 after:bottom-9 after:rounded-xl after:border after:border-dashed">
            <div
              className="absolute top-2.5 left-1/2 h-5 w-18 -translate-x-1/2 rounded-full bg-zinc-800"
              aria-hidden="true"
            />
            <Smartphone
              className="text-primary"
              size={28}
              strokeWidth={1.25}
              aria-hidden="true"
            />
            <strong className="text-xs font-medium">{label}</strong>
            <span className="text-xs text-muted-foreground">
              {placeholderText}
            </span>
          </div>
        )}
      </div>
      <figcaption className="text-xs tracking-wide text-muted-foreground">
        {label}
      </figcaption>
    </figure>
  )
}
