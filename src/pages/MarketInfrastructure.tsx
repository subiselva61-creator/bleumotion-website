import { Link } from "react-router-dom"
import { ShieldAlert, Scale, Network, Leaf } from "lucide-react"
import Hero from "@/components/sections/hero/default"
import Items from "@/components/sections/items/default"
import CTA from "@/components/sections/cta/default"
import { Section } from "@/components/ui/section"
import { Badge } from "@/components/ui/badge"

export default function MarketInfrastructure() {
  return (
    <>
      <Hero
        badge={
          <Badge
            variant="outline"
            className="animate-appear border-brand/40 text-brand"
          >
            <span className="text-brand/90">Thought leadership</span>
          </Badge>
        }
        title="Global South cross‑border market infrastructure"
        description="A concise perspective on why reliable market connectivity matters — and how independent advisory helps institutions assess options without assuming a single predetermined model."
        buttons={[
          { href: "/services", text: "Explore Services", variant: "default" },
          { href: "/contact", text: "Contact Us", variant: "glow" },
        ]}
        mockup={false}
        className="pb-12 sm:pb-16 md:pb-20"
      />

      <Section>
        <div className="max-w-container mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold sm:text-5xl">
            Why connectivity matters
          </h2>
          <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
            Cross-border capital markets depend on trusted post-trade
            infrastructure: ownership records, settlement finality, custody and
            the operating links that let issuers and investors meet across
            jurisdictions. Where that plumbing is incomplete or hard to
            navigate, sustainable-finance opportunities and domestic market
            development can remain harder to reach than capital availability
            alone would suggest.
          </p>
          <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
            The need is for reliable Global South cross-border market
            infrastructure — frameworks and operating arrangements that help
            connect issuers, investors and sustainable-finance opportunities
            with clarity and discipline.
          </p>
        </div>
      </Section>

      <Items
        title="Challenges institutions often need to assess"
        items={[
          {
            title: "Fragmented market rules",
            description:
              "Differing national definitions, reporting expectations and market practices can raise diligence costs and slow the creation of scalable investment products.",
            icon: <Scale className="size-5 stroke-1" />,
          },
          {
            title: "Perceived investment risk",
            description:
              "Political, currency and legal-framework concerns often elevate risk premiums for institutional capital looking at emerging and frontier markets.",
            icon: <ShieldAlert className="size-5 stroke-1" />,
          },
          {
            title: "Limited scale and complex post-trade",
            description:
              "Smaller individual projects and multi-jurisdictional settlement chains can make cross-border participation costly and operationally heavy.",
            icon: <Network className="size-5 stroke-1" />,
          },
        ]}
      />

      <Section>
        <div className="max-w-container mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold sm:text-5xl">
            BLEUMOTION&apos;s role
          </h2>
          <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
            BLEUMOTION is an independent advisory firm. We help senior
            decision-makers assess strategic priorities, design institutional
            and operating arrangements, and deliver international connectivity
            programmes — including ICSD and global-custodian access options
            where relevant.
          </p>
          <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
            We do not create, sponsor, capitalise, own or launch a new
            international central securities depository. Our work is to help
            institutions evaluate options, strengthen governance and move from
            assessment into executable delivery.
          </p>
          <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
            Related service areas include{" "}
            <Link
              to="/services#sovereign-fmi"
              className="text-foreground font-medium underline-offset-4 hover:underline"
            >
              sovereign FMI and CSD transformation
            </Link>
            ,{" "}
            <Link
              to="/services#global-custody"
              className="text-foreground font-medium underline-offset-4 hover:underline"
            >
              global custody and international access
            </Link>
            , and{" "}
            <Link
              to="/services#programme-integration"
              className="text-foreground font-medium underline-offset-4 hover:underline"
            >
              executive programme integration
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section className="bg-muted/30">
        <div className="surface-card max-w-container mx-auto max-w-3xl p-8 sm:p-10">
          <div className="bg-brand/10 text-brand mb-4 flex size-12 items-center justify-center rounded-xl">
            <Leaf className="size-6 stroke-1" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-semibold sm:text-5xl">
            Climate accelerator
          </h2>
          <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
            Where clients are developing sustainable-finance pipelines,
            BLEUMOTION can advise on how market-infrastructure readiness,
            taxonomy alignment and post-trade design support a climate
            accelerator approach — project preparation, technical assistance and
            pipeline development that sit alongside settlement and custody
            questions.
          </p>
          <p className="text-muted-foreground mt-4 text-lg leading-relaxed">
            The focus remains institutional and operational: helping sponsors
            understand what must be true in market design and connectivity for
            sustainable assets to be accessible to institutional capital.
          </p>
        </div>
      </Section>

      <CTA
        title="Want to assess cross-border market connectivity for your institution?"
        buttons={[{ href: "/contact", text: "Get in Touch", variant: "default" }]}
      />
    </>
  )
}
