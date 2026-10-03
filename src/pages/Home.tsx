import {
  Building2,
  Globe2,
  Layers,
  ShieldAlert,
  Workflow,
  Landmark,
  Scale,
  ArrowLeftRight,
  Network,
} from "lucide-react"
import { Link } from "react-router-dom"
import Hero from "@/components/sections/hero/default"
import Items from "@/components/sections/items/default"
import Stats from "@/components/sections/stats/default"
import CTA from "@/components/sections/cta/default"
import BrandVisual from "@/components/site/BrandVisual"
import { Section } from "@/components/ui/section"
import { Badge } from "@/components/ui/badge"
import { Item, ItemDescription, ItemTitle } from "@/components/ui/item"
import { services } from "@/data/services"

export default function Home() {
  return (
    <>
      <Hero
        badge={
          <Badge
            variant="outline"
            className="animate-appear border-brand/40 text-brand"
          >
            <span className="text-brand/90">
              Independent executive advisory · Dubai
            </span>
          </Badge>
        }
        title="Independent executive advice for financial‑market infrastructure"
        description="BLEUMOTION helps CSDs, exchanges, central banks, regulators, governments and institutional investors turn capital-market objectives into institutional design, operating services and practical international connectivity."
        buttons={[
          { href: "/services", text: "Explore Services", variant: "default" },
          { href: "/contact", text: "Talk to Us", variant: "glow" },
        ]}
        mockup={false}
        className="pb-8 sm:pb-12 md:pb-16"
      />

      <Stats
        items={[
          {
            label: "leadership",
            value: "30",
            suffix: "+",
            description: "years of executive experience",
          },
          {
            label: "markets",
            value: "50",
            suffix: "+",
            description: "international markets worked across",
          },
          {
            label: "services",
            value: 5,
            description: "focused advisory service areas",
          },
          {
            label: "principals",
            value: 2,
            description: "senior partners leading engagements",
          },
        ]}
      />

      <Section>
        <div className="max-w-container mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-3xl font-semibold sm:text-5xl">
            What BLEUMOTION does
          </h2>
          <p className="text-muted-foreground mt-6 text-lg text-balance sm:text-xl">
            BLEUMOTION provides independent executive advice on sovereign
            financial-market infrastructure, global custody, complex
            cross-border capital markets and frozen financial assets. The work
            covers infrastructure design, transformation and international
            integration — with emphasis on governance, resilient institutional
            design and disciplined delivery.
          </p>
          <p className="text-muted-foreground mt-4 text-lg text-balance sm:text-xl">
            The firm draws on more than thirty years of executive leadership and
            experience across international markets, working with senior
            decision-makers from assessment into execution.
          </p>
          <BrandVisual className="mt-10 w-full" />
        </div>
      </Section>

      <Items
        title="Who we advise"
        items={[
          {
            title: "CSDs & exchanges",
            description:
              "Strategic priorities, operating design and international connectivity for post-trade institutions.",
            icon: <Landmark className="size-5 stroke-1" />,
          },
          {
            title: "Central banks & regulators",
            description:
              "Governance, institutional responsibilities and market-structure decisions with clear decision gates.",
            icon: <Scale className="size-5 stroke-1" />,
          },
          {
            title: "Governments & public sponsors",
            description:
              "Capital-market objectives translated into institutional design and delivery programmes.",
            icon: <Building2 className="size-5 stroke-1" />,
          },
          {
            title: "Financial institutions & investors",
            description:
              "Practical access, custody and post-trade questions that affect participation and outcomes.",
            icon: <Network className="size-5 stroke-1" />,
          },
        ]}
      />

      <Items
        title="Practical outcomes"
        items={[
          {
            title: "Institutional design",
            description:
              "Requirements, responsibilities and board-ready decision frameworks.",
            icon: <Scale className="size-5 stroke-1" />,
          },
          {
            title: "Operating services",
            description:
              "Settlement, custody, servicing and participant workflows with clear ownership.",
            icon: <ArrowLeftRight className="size-5 stroke-1" />,
          },
          {
            title: "Transformation programmes",
            description:
              "Sequenced roadmaps from assessment into disciplined implementation.",
            icon: <Workflow className="size-5 stroke-1" />,
          },
          {
            title: "International connectivity",
            description:
              "Access options, dependencies and readiness for cross-border participation.",
            icon: <Globe2 className="size-5 stroke-1" />,
          },
        ]}
      />

      <Section>
        <div className="max-w-container mx-auto flex flex-col items-center gap-10">
          <div className="max-w-[640px] text-center">
            <h2 className="text-3xl font-semibold sm:text-5xl">Services</h2>
            <p className="text-muted-foreground mt-4 text-lg">
              Five service areas spanning FMI transformation, international
              access, post-trade services, restricted assets and programme
              delivery.
            </p>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Link
                  key={service.id}
                  to={`/services#${service.id}`}
                  className="surface-card surface-card-interactive group p-6"
                >
                  <Item>
                    <ItemTitle className="flex items-center gap-3">
                      <span className="bg-brand/10 text-brand flex size-10 items-center justify-center rounded-xl">
                        <Icon className="size-5 stroke-1" />
                      </span>
                      {service.title}
                    </ItemTitle>
                    <ItemDescription className="max-w-none">
                      {service.summary}
                    </ItemDescription>
                  </Item>
                </Link>
              )
            })}
          </div>
          <div className="text-muted-foreground flex flex-wrap justify-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1">
              <Building2 className="size-4" /> FMI
            </span>
            <span className="inline-flex items-center gap-1">
              <Globe2 className="size-4" /> Custody
            </span>
            <span className="inline-flex items-center gap-1">
              <Layers className="size-4" /> Funds & ETFs
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldAlert className="size-4" /> Restricted assets
            </span>
            <span className="inline-flex items-center gap-1">
              <Workflow className="size-4" /> Delivery
            </span>
          </div>
        </div>
      </Section>

      <Section>
        <div className="surface-card max-w-container mx-auto max-w-3xl p-8 text-center sm:p-12">
          <h2 className="text-3xl font-semibold sm:text-5xl">
            Global South cross-border market infrastructure
          </h2>
          <p className="text-muted-foreground mt-6 text-lg text-balance">
            Many markets face fragmented rules, perceived investment risk,
            limited scale and complex cross-border post-trade processes.
            BLEUMOTION advises on these questions as an independent firm —
            helping clients evaluate options and design practical connectivity,
            not sponsoring or launching a new international depository.
          </p>
          <Link
            to="/market-infrastructure"
            className="text-brand mt-8 inline-flex text-sm font-semibold underline-offset-4 hover:underline"
          >
            Read the perspective →
          </Link>
        </div>
      </Section>

      <CTA
        title="Ready to discuss a market-infrastructure or cross-border connectivity mandate?"
        buttons={[{ href: "/contact", text: "Get in Touch", variant: "default" }]}
      />
    </>
  )
}
