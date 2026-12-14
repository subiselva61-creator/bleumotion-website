import { cn } from "@/lib/utils"

interface PhotoBandProps {
  src: string
  alt: string
  caption?: string
  className?: string
  size?: "md" | "lg"
}

export default function PhotoBand({
  src,
  alt,
  caption,
  className,
  size = "md",
}: PhotoBandProps) {
  return (
    <figure
      className={cn(
        "relative w-full overflow-hidden",
        size === "lg" ? "h-52 sm:h-64 md:h-72" : "h-40 sm:h-52 md:h-60",
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        className="animate-photo-band absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/50"
        aria-hidden="true"
      />
      {caption ? (
        <figcaption className="text-muted-foreground absolute bottom-3 left-1/2 z-10 w-full max-w-container -translate-x-1/2 px-6 text-center text-xs tracking-wide">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
