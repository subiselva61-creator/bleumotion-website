import { logo } from "@/config/site"
import { cn } from "@/lib/utils"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  /** "horizontal" sets the mark beside the wordmark; "stacked" puts it above. */
  variant?: "horizontal" | "stacked"
  className?: string
}

/**
 * The brand artwork is a dark-navy vertical lockup intended for white
 * backgrounds, so on a dark surface it has almost no contrast. We use its alpha
 * channel as a mask and paint the shape with brand tokens instead, which keeps
 * the mark legible in both themes. The mask is sized so only the artwork above
 * the baked-in wordmark shows; the wordmark itself is set in live text.
 */

/** Mark box. aspect ratio = artwork width / height of the mark region. */
const markSizes = {
  sm: "h-8",
  md: "h-10",
  lg: "h-14",
}

const wordmarkSizes = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-2xl",
}

const markStyle: React.CSSProperties = {
  WebkitMaskImage: `url(${logo.src})`,
  maskImage: `url(${logo.src})`,
  WebkitMaskSize: "100% auto",
  maskSize: "100% auto",
  WebkitMaskPosition: "top",
  maskPosition: "top",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
}

export default function Logo({
  size = "md",
  variant = "horizontal",
  className = "",
}: LogoProps) {
  const mark = (
    <span
      aria-hidden="true"
      style={markStyle}
      className={cn(
        "logo-mark block aspect-[824/736] shrink-0",
        markSizes[size]
      )}
    />
  )

  const wordmark = (
    <span
      className={cn(
        "text-foreground leading-none font-bold tracking-[0.02em]",
        wordmarkSizes[size]
      )}
    >
      BLEUMOTION
    </span>
  )

  return (
    <span
      className={cn(
        "inline-flex",
        variant === "stacked"
          ? "flex-col items-center gap-2"
          : "items-center gap-2",
        className
      )}
    >
      {mark}
      {wordmark}
    </span>
  )
}
