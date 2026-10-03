import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import Hero from "@/components/sections/hero/default"
import CTA from "@/components/sections/cta/default"
import { Section } from "@/components/ui/section"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardTitle,
} from "@/components/ui/card"
import { LinkButton } from "@/components/ui/link-button"
import { services } from "@/data/services"

export default function Services() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.slice(1)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [location.hash])

  return (
    <>
      <Hero
        badge={
          <Badge
            variant="outline"
            className="animate-appear border-brand/40 text-brand"
          >
            <span className="text-brand/90">Advisory services</span>
          </Badge>
        }
        title="Services"
        description="Independent executive advice spanning sovereign market infrastructure, global custody, post-trade services, restricted assets and programme delivery — from assessment into execution."
        buttons={[
          { href: "/contact", text: "Discuss a mandate", variant: "default" },
        ]}
        mockup={false}
        className="pb-12 sm:pb-16 md:pb-20"
      />

      <Section>
        <div className="max-w-container mx-auto max-w-3xl text-center">
          <p className="text-muted-foreground text-lg">
            Each engagement starts from the institution&apos;s own agenda.
            Example first assignments below are illustrative of how work often
            begins; they are not published client case studies.
          </p>
          <nav
            aria-label="Service areas"
            className="bg-card/50 border-border/60 mt-8 inline-flex flex-wrap justify-center gap-1 rounded-full border p-1.5 backdrop-blur-sm"
          >
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="hover:bg-foreground/5 rounded-full px-4 py-2 text-sm font-medium transition-colors"
              >
                {service.shortTitle}
              </a>
            ))}
          </nav>
        </div>
      </Section>

      {services.map((service, index) => {
        const Icon = service.icon
        return (
          <Section
            key={service.id}
            id={service.id}
            className={`scroll-mt-28 ${index % 2 === 1 ? "bg-muted/30" : ""}`}
          >
            <div className="max-w-container mx-auto grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
              <div>
                <div className="bg-brand/10 text-brand mb-4 flex size-12 items-center justify-center rounded-xl">
                  <Icon className="size-6 stroke-1" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-semibold sm:text-4xl">
                  {service.title}
                </h2>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {service.summary}
                </p>
                <div className="mt-8">
                  <LinkButton href="/contact" variant="default" size="default">
                    Talk about this service
                  </LinkButton>
                </div>
              </div>
              <Card className="surface-card ring-0">
                <CardContent className="space-y-6 p-6 sm:p-8">
                  <div>
                    <CardTitle className="text-sm font-semibold tracking-wide uppercase">
                      Client problem
                    </CardTitle>
                    <p className="text-muted-foreground mt-2 leading-relaxed">
                      {service.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-wide uppercase">
                      How BLEUMOTION helps
                    </h3>
                    <p className="text-muted-foreground mt-2 leading-relaxed">
                      {service.approach}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-wide uppercase">
                      Illustrative first assignment
                    </h3>
                    <p className="text-muted-foreground mt-2 leading-relaxed">
                      {service.firstAssignment}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-wide uppercase">
                      Example client outputs
                    </h3>
                    <ul className="text-muted-foreground mt-3 list-disc space-y-1 pl-5">
                      {service.outputs.map((output) => (
                        <li key={output}>{output}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </Section>
        )
      })}

      <CTA
        title="Looking for a focused first assignment?"
        buttons={[{ href: "/contact", text: "Get in Touch", variant: "default" }]}
      />
    </>
  )
}
