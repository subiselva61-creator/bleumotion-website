import { ArrowRightIcon } from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

import Github from "../../logos/github"
import { Badge } from "../../ui/badge"
import Glow from "../../ui/glow"
import { LinkButton, type LinkButtonProps } from "../../ui/link-button"
import { Mockup, MockupFrame } from "../../ui/mockup"
import Screenshot from "../../ui/screenshot"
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
  /** Extra visual under CTAs (e.g. BrandVisual). Ignored when mockup is set. */
  visual?: ReactNode
}

const DEFAULT_HERO_BUTTONS: HeroButtonProps[] = [
  {
    href: "https://www.launchuicomponents.com/",
    text: "Get Started",
    variant: "default",
  },
  {
    href: "https://www.launchuicomponents.com/",
    text: "GitHub",
    variant: "glow",
    icon: <Github className="mr-2 size-4" />,
  },
]

const DEFAULT_HERO_BADGE = (
  <Badge variant="outline" className="animate-appear border-brand/40 text-brand">
    <span className="text-brand/90">New version of Launch UI is out!</span>
    <a
      href="https://www.launchuicomponents.com/"
      className="text-brand flex items-center gap-1"
    >
      Get started
      <ArrowRightIcon className="size-3" />
    </a>
  </Badge>
)

const DEFAULT_HERO_MOCKUP = (
  <Screenshot
    srcLight="/placeholder-light.svg"
    srcDark="/placeholder-dark.svg"
    alt="Launch UI app screenshot"
    width={1248}
    height={765}
    loading="eager"
    className="w-full"
  />
)

export default function Hero({
  title = "Give your big idea the design it deserves",
  description = "Professionally designed blocks and templates built with React, Shadcn/ui and Tailwind that will help your product stand out.",
  mockup = DEFAULT_HERO_MOCKUP,
  badge = DEFAULT_HERO_BADGE,
  buttons = DEFAULT_HERO_BUTTONS,
  className,
  visual,
}: HeroProps) {
  // The bottom fade is there to blend a mockup/visual into the next section.
  // Without one it just clips the description, so only apply it when needed.
  const hasBottomVisual = mockup !== false || Boolean(visual)

  return (
    <Section
      className={cn(
        "page-atmosphere relative overflow-hidden pt-6 pb-0 sm:pt-8 sm:pb-0 md:pt-10 md:pb-0",
        hasBottomVisual && "fade-bottom",
        className
      )}
    >
      <div className="max-w-container relative z-10 mx-auto flex flex-col gap-8 pt-4 sm:gap-10 sm:pt-6">
        <div className="flex flex-col items-center gap-6 text-center sm:gap-8">
          {badge !== false && badge}
          <h1 className="animate-appear text-foreground relative z-10 max-w-[20ch] text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="animate-appear text-muted-foreground relative z-10 max-w-[620px] text-base leading-relaxed text-balance delay-100 sm:text-lg">
            {description}
          </p>
          {buttons !== false && buttons.length > 0 && (
            <div className="animate-appear relative z-10 flex flex-wrap justify-center gap-4 delay-300">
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

          {mockup !== false ? (
            <div className="relative w-full pt-12">
              <MockupFrame
                className="animate-appear delay-700"
                size="small"
              >
                <Mockup
                  type="responsive"
                  className="bg-background/90 w-full rounded-xl border-0"
                >
                  {mockup}
                </Mockup>
              </MockupFrame>
              <Glow
                variant="top"
                className="animate-appear-zoom delay-1000"
              />
            </div>
          ) : visual ? (
            <div className="animate-appear relative w-full delay-500">
              {visual}
            </div>
          ) : null}
        </div>
      </div>

      {/* Signature blue horizon glow. Fades on its own so it blends into the
          next section without masking the hero copy. */}
      <div className="fade-bottom pointer-events-none absolute inset-x-0 bottom-0 h-[28rem] overflow-hidden sm:h-[36rem]">
        <Glow
          variant="bottom"
          className="animate-appear-zoom scale-110 delay-300"
        />
      </div>
    </Section>
  )
}
