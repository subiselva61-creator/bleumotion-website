import { Mail, MapPin, Phone, Share2 } from "lucide-react"
import Hero from "@/components/sections/hero/default"
import CTA from "@/components/sections/cta/default"
import { Section } from "@/components/ui/section"
import { Badge } from "@/components/ui/badge"
import { team } from "@/data/team"

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")

export default function Team() {
  return (
    <>
      <Hero
        badge={
          <Badge
            variant="outline"
            className="animate-appear border-brand/40 text-brand"
          >
            <span className="text-brand/90">Our team</span>
          </Badge>
        }
        title="The people behind BLEUMOTION"
        description="Two principals with more than fifty years of combined executive experience across financial-market infrastructure, global custody and sustainable finance."
        buttons={false}
        mockup={false}
        className="pb-10 sm:pb-14"
      />

      <Section className="pt-0 sm:pt-0 md:pt-0">
        <div className="max-w-container mx-auto max-w-3xl">
          <p className="text-muted-foreground text-center text-sm leading-relaxed">
            Prior institutional roles described on this page are personal
            executive experience. They are not BLEUMOTION client assignments.
          </p>
        </div>
      </Section>

      {team.map((member, index) => (
        <Section
          key={member.id}
          id={member.id}
          className={index % 2 === 1 ? "bg-muted/30" : undefined}
        >
          <div className="max-w-container mx-auto">
            <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
              {/* Identity column */}
              <div className="lg:sticky lg:top-28 lg:self-start">
                <div className="surface-card p-6">
                  <span
                    aria-hidden="true"
                    className="from-brand-foreground to-brand text-background mb-5 flex size-14 items-center justify-center rounded-2xl bg-linear-to-br text-lg font-semibold tracking-tight"
                  >
                    {initials(member.name)}
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    {member.name}
                  </h2>
                  <p className="text-brand mt-1 text-sm font-medium">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                    {member.summary}
                  </p>

                  <div className="border-border/60 mt-6 space-y-3 border-t pt-5 text-sm">
                    {member.location && (
                      <p className="text-muted-foreground flex items-center gap-2">
                        <MapPin
                          className="text-brand size-4 shrink-0"
                          aria-hidden="true"
                        />
                        {member.location}
                      </p>
                    )}
                    <a
                      href={`mailto:${member.email}`}
                      className="text-foreground hover:text-brand flex items-center gap-2 break-all transition-colors"
                    >
                      <Mail
                        className="text-brand size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {member.email}
                    </a>
                    {member.phone && (
                      <a
                        href={`tel:${member.phone.replace(/\s/g, "")}`}
                        className="text-foreground hover:text-brand flex items-center gap-2 transition-colors"
                      >
                        <Phone
                          className="text-brand size-4 shrink-0"
                          aria-hidden="true"
                        />
                        {member.phone}
                      </a>
                    )}
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-brand flex items-center gap-2 transition-colors"
                      >
                        <Share2
                          className="text-brand size-4 shrink-0"
                          aria-hidden="true"
                        />
                        LinkedIn profile
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Biography column */}
              <div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {member.highlights.map((highlight) => (
                    <div
                      key={highlight.value}
                      className="surface-card surface-card-interactive p-5"
                    >
                      <p className="text-brand text-2xl font-semibold tracking-tight">
                        {highlight.value}
                      </p>
                      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                        {highlight.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 space-y-5">
                  {member.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="text-muted-foreground leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-10">
                  <h3 className="text-xs font-semibold tracking-wide uppercase">
                    Background
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {member.credentials.map((credential) => (
                      <li
                        key={credential}
                        className="border-border/60 bg-card/50 text-muted-foreground rounded-full border px-3 py-1.5 text-sm"
                      >
                        {credential}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Section>
      ))}

      <CTA
        title="Work directly with the principals"
        buttons={[
          { href: "/contact", text: "Get in Touch", variant: "default" },
          { href: "/services", text: "Explore Services", variant: "glow" },
        ]}
      />
    </>
  )
}
