import { logo } from "@/config/site"
import { cn } from "@/lib/utils"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  /** "horizontal" sets the mark beside the wordmark; "stacked" puts it above. */
  variant?: "horizontal" | "stacked"
  className?: string
}

/**
 * Mark + wordmark are cropped from the 4K brand lockup.
 * Light mode shows the authentic navy artwork. Dark mode paints the same
 * alpha shapes with theme logo gradients so the mark stays visible.
 */

const markSizes = {
  sm: "h-8",
  md: "h-10",
  lg: "h-14",
}

const wordmarkSizes = {
  sm: "h-3.5",
  md: "h-5",
  lg: "h-6",
}

function MaskedAsset({
  src,
  className,
}: {
  src: string
  className?: string
}) {
  const style: React.CSSProperties = {
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  }

  return <span aria-hidden="true" style={style} className={className} />
}

export default function Logo({
  size = "md",
  variant = "horizontal",
  className = "",
}: LogoProps) {
  const mark = (
    <>
      {/* Authentic navy artwork — light mode */}
      <img
        src={logo.mark}
        alt=""
        aria-hidden="true"
        className={cn(
          "w-auto shrink-0 object-contain dark:hidden",
          markSizes[size]
        )}
      />
      {/* Theme-painted silhouette — dark mode */}
      <MaskedAsset
        src={logo.mark}
        className={cn(
          "logo-mark hidden aspect-square shrink-0 dark:block",
          markSizes[size]
        )}
      />
    </>
  )

  const wordmark = (
    <>
      <img
        src={logo.wordmark}
        alt=""
        aria-hidden="true"
        className={cn(
          "w-auto shrink-0 object-contain dark:hidden",
          wordmarkSizes[size]
        )}
      />
      <MaskedAsset
        src={logo.wordmark}
        className={cn(
          "logo-mark hidden aspect-[1280/136] shrink-0 dark:block",
          wordmarkSizes[size]
        )}
      />
    </>
  )

  return (
    <span
      className={cn(
        "inline-flex",
        variant === "stacked"
          ? "flex-col items-center gap-2"
          : "items-center gap-2.5",
        className
      )}
      role="img"
      aria-label={logo.alt}
    >
      {mark}
      {wordmark}
    </span>
  )
}
