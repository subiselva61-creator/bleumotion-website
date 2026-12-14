import { Link } from "react-router-dom"
import { ShieldAlert, Scale, Network, Leaf } from "lucide-react"

const challenges = [
  {
    title: "Fragmented market rules",
    description:
      "Differing national definitions, reporting expectations and market practices can raise diligence costs and slow the creation of scalable investment products.",
    icon: Scale,
  },
  {
    title: "Perceived investment risk",
    description:
      "Political, currency and legal-framework concerns often elevate risk premiums for institutional capital looking at emerging and frontier markets.",
    icon: ShieldAlert,
  },
  {
    title: "Limited scale and complex post-trade",
    description:
      "Smaller individual projects and multi-jurisdictional settlement chains can make cross-border participation costly and operationally heavy.",
    icon: Network,
  },
]

export default function MarketInfrastructure() {
  return (
    <div>
      <section className="meadow-hero-band">
        <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-5 px-5 pt-16 pb-24">
          <p className="meadow-kicker">Perspective</p>
          <h1 className="font-heading max-w-3xl text-4xl font-semibold tracking-tight text-[var(--meadow-ink)] sm:text-5xl">
            Global South cross‑border market infrastructure
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[var(--meadow-muted)]">
            Why reliable market connectivity matters — and how independent
            advisory helps institutions assess options without assuming a single
            predetermined model.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/services" className="meadow-btn">
              Explore Services
            </Link>
            <Link to="/contact" className="meadow-btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[720px] px-5 py-16">
        <h2 className="font-heading text-3xl font-semibold">
          Why connectivity matters
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-[var(--meadow-muted)]">
          Cross-border financial markets depend on trusted post-trade
          infrastructure: ownership records, settlement finality, custody and
          the operating links that let issuers and investors meet across
          jurisdictions. Where that plumbing is incomplete or hard to navigate,
          sustainable-finance opportunities and domestic market development can
          remain harder to reach than capital availability alone would suggest.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-[var(--meadow-muted)]">
          The need is for reliable Global South cross-border market
          infrastructure — frameworks and operating arrangements that help
          connect issuers, investors and sustainable-finance opportunities with
          clarity and discipline.
        </p>
      </section>

      <section className="border-y border-[var(--meadow-border)] bg-[color-mix(in_oklab,var(--meadow-wash)_45%,transparent)]">
        <div className="mx-auto max-w-[1120px] px-5 py-16">
          <h2 className="font-heading max-w-xl text-3xl font-semibold">
            Challenges institutions often need to assess
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {challenges.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="meadow-panel p-6">
                  <Icon
                    className="size-5 stroke-1 text-[var(--meadow-accent)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading mt-4 text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--meadow-muted)]">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[720px] px-5 py-16">
        <h2 className="font-heading text-3xl font-semibold">
          BLEUMOTION&apos;s role
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-[var(--meadow-muted)]">
          BLEUMOTION is an independent advisory firm. We help senior
          decision-makers assess strategic priorities, design institutional and
          operating arrangements, and deliver international connectivity
          programmes — including FMI and global-custodian access options where
          relevant.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-[var(--meadow-muted)]">
          We do not create, sponsor, capitalise, own or launch market
          infrastructure. Our work is to help institutions evaluate options,
          strengthen governance and move from assessment into executable
          delivery.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-[var(--meadow-muted)]">
          Related service areas include{" "}
          <Link
            to="/services#sovereign-fmi"
            className="font-medium text-[var(--meadow-ink)] underline-offset-4 hover:underline"
          >
            Sovereign Advisory
          </Link>
          ,{" "}
          <Link
            to="/services#global-custody"
            className="font-medium text-[var(--meadow-ink)] underline-offset-4 hover:underline"
          >
            Global Custody
          </Link>
          , and{" "}
          <Link
            to="/services#programme-integration"
            className="font-medium text-[var(--meadow-ink)] underline-offset-4 hover:underline"
          >
            Programme Delivery
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-[720px] px-5 pb-16">
        <div className="meadow-panel p-8 sm:p-10">
          <Leaf
            className="size-6 stroke-1 text-[var(--meadow-accent)]"
            aria-hidden="true"
          />
          <h2 className="font-heading mt-4 text-3xl font-semibold">
            Climate accelerator
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--meadow-muted)]">
            Where clients are developing sustainable-finance pipelines,
            BLEUMOTION can advise on how market-infrastructure readiness,
            taxonomy alignment and post-trade design support a climate
            accelerator approach — project preparation, technical assistance and
            pipeline development that sit alongside settlement and custody
            questions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 pb-16">
        <div className="meadow-panel flex flex-col gap-4 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <h2 className="font-heading max-w-xl text-2xl font-semibold sm:text-3xl">
            Want to assess cross-border market connectivity?
          </h2>
          <Link to="/contact" className="meadow-btn shrink-0">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
