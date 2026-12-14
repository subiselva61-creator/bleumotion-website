import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

import { LinkButton, type LinkButtonProps } from "../../ui/link-button"
import { Section } from "../../ui/section"

interface HeroButtonProps extends Omit<LinkButtonProps, "children"> {
  text: string
}

interface HeroProps {
  title?: string
  description?: string
  mockup?: ReactNode | false
  badge?: ReactNode | false
  buttons?: HeroButtonProps[] | false
  className?: string
  visual?: ReactNode
  backgroundImage?: string
  backgroundAlt?: string
}

export default function Hero({
  title = "",
  description = "",
  mockup = false,
  badge = false,
  buttons = false,
  className,
  visual,
  backgroundImage,
  backgroundAlt = "",
}: HeroProps) {
  const hasPhoto = Boolean(backgroundImage)
  const hasBottomVisual = !hasPhoto && (mockup !== false || Boolean(visual))

  return (
    <Section
      className={cn(
        "relative overflow-hidden pt-8 pb-0 sm:pt-10 md:pt-12",
        !hasPhoto && "page-atmosphere",
        hasBottomVisual && "fade-bottom",
        hasPhoto && "min-h-[68vh] sm:min-h-[72vh]",
        className
      )}
    >
      {hasPhoto ? (
        <>
          <img
            src={backgroundImage}
            alt={backgroundAlt}
            className="animate-hero-photo absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"
            aria-hidden="true"
          />
        </>
      ) : null}

      <div
        className={cn(
          "max-w-container relative z-10 mx-auto flex flex-col gap-8 pt-6 sm:gap-10 sm:pt-8",
          hasPhoto && "justify-center py-20 sm:py-28"
        )}
      >
        <div className="flex max-w-3xl flex-col items-start gap-5 text-left sm:gap-6">
          {!hasPhoto && badge !== false && badge}
          <p
            className={cn(
              "font-heading animate-appear text-sm font-semibold tracking-[0.2em] uppercase",
              hasPhoto ? "text-white/70" : "text-brand"
            )}
          >
            BLEUMOTION
          </p>
          <h1
            className={cn(
              "font-heading animate-appear relative z-10 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl",
              hasPhoto ? "text-white" : "text-foreground"
            )}
          >
            {title}
          </h1>
          <p
            className={cn(
              "animate-appear relative z-10 max-w-2xl text-base leading-relaxed text-balance delay-100 sm:text-lg",
              hasPhoto ? "text-white/85" : "text-muted-foreground"
            )}
          >
            {description}
          </p>
          {buttons !== false && buttons.length > 0 && (
            <div className="animate-appear relative z-10 flex flex-wrap gap-3 delay-200">
              {buttons.map((button) => (
                <LinkButton
                  key={`${button.href}-${button.text}`}
                  variant={button.variant || "default"}
                  size="lg"
                  href={button.href}
                  icon={button.icon}
                  iconRight={button.iconRight}
                >
                  {button.text}
                </LinkButton>
              ))}
            </div>
          )}

          {!hasPhoto && visual ? (
            <div className="animate-appear relative w-full delay-300">
              {visual}
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  )
}
