import { ArrowRight, Mail, Share2 } from "lucide-react"
import { Link } from "react-router-dom"
import Hero from "@/components/sections/hero/default"
import CTA from "@/components/sections/cta/default"
import { Section } from "@/components/ui/section"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { companyInfo, contacts, socialLinks } from "@/config/site"

const bios = [
  {
    name: contacts.stephan.name,
    role: contacts.stephan.role,
    email: contacts.stephan.email,
    body: "Founder & CEO of BLEUMOTION, with more than three decades of international executive experience and over twenty years at Euroclear. His prior work spans twelve international market links, European CSD integration, enterprise restructuring, investment-fund and ETF infrastructure and the MFEX acquisition. His education includes EPFL, EURECOM and Harvard Business School’s Program for Management Development.",
  },
  {
    name: contacts.sudip.name,
    role: contacts.sudip.role,
    email: contacts.sudip.email,
    body: "Senior capital-markets expert with more than twenty-five years of international experience and former Head of Global Capital Markets at Euroclear. His prior work includes i-Link, international access frameworks in Panama, Peru, the UAE and Saudi Arabia, collateralised issuance and digital green-bond distribution and settlement. His experience includes engagement with finance ministries, central banks and international financial institutions.",
  },
]

export default function About() {
  return (
    <>
      <Hero
        badge={
          <Badge
            variant="outline"
            className="animate-appear border-brand/40 text-brand"
          >
            <span className="text-brand/90">Established 2023</span>
          </Badge>
        }
        title="About BLEUMOTION"
        description="An independent executive advisory firm focused on sovereign financial-market infrastructure, global custody and complex cross-border capital markets."
        buttons={false}
        mockup={false}
        className="pb-12 sm:pb-16 md:pb-20"
      />

      <Section>
        <div className="max-w-container mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold sm:text-5xl">The firm</h2>
          <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
            BLEUMOTION provides independent executive advice on sovereign
            financial-market infrastructure, global custody, complex
            cross-border capital markets and frozen financial assets. Its
            clients include governments, central banks, regulators, FMIs,
            financial institutions and institutional investors. The work covers
            infrastructure design, transformation and international integration.
          </p>
          <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
            Expertise includes CSDs and ICSDs, securities settlement, custody
            and post-trade operations, investment funds, ETFs, capital-market
            development and international financial centres. A further advisory
            area addresses restricted or immobilised assets, sanctions-related
            custody, release mechanisms, asset exchanges and swaps, and the
            associated regulatory and operating questions.
          </p>
          <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
            The firm addresses institutional, regulatory and operational
            challenges across jurisdictions. It draws on more than thirty years
            of executive leadership and experience in over fifty international
            markets. It works with senior decision-makers from assessment into
            execution to improve connectivity and institutional outcomes, with
            emphasis on governance, resilient institutional design and
            disciplined delivery.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              { label: "Registered name", value: companyInfo.name },
              { label: "Location", value: companyInfo.address },
              { label: "Established", value: companyInfo.established },
              {
                label: "Sector",
                value: `${companyInfo.sector} · ${companyInfo.ownership}`,
              },
            ].map((fact) => (
              <Card
                key={fact.label}
                className="surface-card surface-card-interactive ring-0"
              >
                <CardHeader className="pb-2">
                  <CardDescription className="text-brand/80 text-xs font-semibold tracking-wide uppercase">
                    {fact.label}
                  </CardDescription>
                  <CardTitle className="text-base font-medium">
                    {fact.value}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>

          {socialLinks.linkedin && (
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground mt-8 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
            >
              <Share2 className="size-4" aria-hidden="true" />
              BLEUMOTION on LinkedIn
            </a>
          )}
        </div>
      </Section>

      <Section className="bg-muted/30">
        <div className="max-w-container mx-auto">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-semibold sm:text-5xl">Leadership</h2>
            <p className="text-muted-foreground mt-4">
              Prior institutional roles described below are personal executive
              experience. They are not BLEUMOTION client assignments.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {bios.map((bio) => (
              <Card
                key={bio.email}
                className="surface-card ring-0"
              >
                <CardHeader>
                  <CardTitle>{bio.name}</CardTitle>
                  <CardDescription className="text-brand font-medium">
                    {bio.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {bio.body}
                  </p>
                  <a
                    href={`mailto:${bio.email}`}
                    className="text-brand mt-6 inline-flex items-center gap-2 break-all text-sm font-medium underline-offset-4 hover:underline"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    {bio.email}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/team"
              className="text-foreground inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
            >
              Read the full profiles
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <CTA
        title="Connect with the BLEUMOTION team"
        buttons={[{ href: "/contact", text: "Get in Touch", variant: "default" }]}
      />
    </>
  )
}
