import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Section } from "@/components/ui/section"

interface SplitPhotoProps {
  src: string
  alt: string
  title: string
  children: ReactNode
  /** Image on the right by default; set reverse for image-left. */
  reverse?: boolean
  className?: string
}

/**
 * Editorial text + photo layout for long-form pages.
 */
export default function SplitPhoto({
  src,
  alt,
  title,
  children,
  reverse = false,
  className,
}: SplitPhotoProps) {
  return (
    <Section className={className}>
      <div
        className={cn(
          "max-w-container mx-auto grid items-center gap-10 lg:grid-cols-2 lg:gap-14",
          reverse && "lg:[&>*:first-child]:order-2"
        )}
      >
        <div>
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
          <div className="text-muted-foreground mt-6 space-y-4 text-lg leading-relaxed">
            {children}
          </div>
        </div>
        <div className="animate-photo-band relative aspect-[4/3] overflow-hidden rounded-none lg:aspect-[5/4]">
          <img
            src={src}
            alt={alt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background/30 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </Section>
  )
}
