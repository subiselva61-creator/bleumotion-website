import { cn } from "@/lib/utils"

import { LinkButton, type LinkButtonProps } from "../../ui/link-button"
import { Section } from "../../ui/section"

interface CTAButtonProps extends Omit<LinkButtonProps, "children"> {
  text: string
}

interface CTAProps {
  title?: string
  buttons?: CTAButtonProps[] | false
  className?: string
}

export default function CTA({
  title = "",
  buttons = false,
  className,
}: CTAProps) {
  return (
    <Section className={cn("relative overflow-hidden", className)}>
      <div className="max-w-container relative z-10 mx-auto flex max-w-2xl flex-col items-start gap-6 sm:gap-8">
        <h2 className="font-heading text-3xl leading-tight font-semibold text-balance sm:text-4xl">
          {title}
        </h2>
        {buttons !== false && buttons.length > 0 && (
          <div className="flex flex-wrap gap-3">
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
      </div>
    </Section>
  )
}
