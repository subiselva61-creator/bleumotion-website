import { useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Mail, MapPin, Phone, Share2 } from "lucide-react"
import { companyInfo, socialLinks } from "@/config/site"
import { team } from "@/data/team"

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")

export default function About() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.slice(1)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [location.hash])

  return (
    <div>
      <section className="meadow-hero-band">
        <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-5 px-5 pt-16 pb-24">
          <p className="meadow-kicker">The firm</p>
          <h1 className="font-heading max-w-3xl text-4xl font-semibold tracking-tight text-[var(--meadow-ink)] sm:text-5xl">
            About BLEUMOTION
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--meadow-muted)]">
            An independent executive advisory firm focused on financial markets,
            including management of pre- and post-trade financial market
            infrastructure, evolving market regulations, global custody and
            payment systems administration, and complex cross-border capital
            flows across markets.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1120px] gap-10 px-5 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="font-heading text-3xl font-semibold">The firm</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-[var(--meadow-muted)]">
            <p>
              BLEUMOTION provides independent executive advice on financial
              markets — spanning pre- and post-trade FMI, global custody,
              payment systems administration, complex cross-border capital flows
              and frozen financial assets. Clients include governments, central
              banks, regulators, FMIs, financial institutions and institutional
              investors.
            </p>
            <p>
              Expertise covers financial market infrastructures (exchanges,
              CCPs, depositories and related systems), securities settlement,
              custody and post-trade operations, investment funds, ETFs,
              financial-market development and international financial centres —
              plus restricted or immobilised assets.
            </p>
            <p>
              The firm draws on more than thirty years of executive leadership
              across fifty-plus international markets, working with senior
              decision-makers from assessment into execution.
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-[var(--meadow-radius)] border border-[var(--meadow-border)]">
          <img
            src="/images/section-advisory.jpg"
            alt="Executive advisory discussion"
            className="aspect-[4/3] h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 pb-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Registered name", value: companyInfo.name },
            { label: "Location", value: companyInfo.address },
            { label: "Established", value: companyInfo.established },
            {
              label: "Sector",
              value: `${companyInfo.sector} · ${companyInfo.ownership}`,
            },
          ].map((fact) => (
            <div key={fact.label} className="meadow-panel p-5">
              <p className="meadow-kicker">{fact.label}</p>
              <p className="mt-2 text-sm font-medium">{fact.value}</p>
            </div>
          ))}
        </div>
        {socialLinks.linkedin ? (
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--meadow-ink)] underline-offset-4 hover:underline"
          >
            <Share2 className="size-4" aria-hidden="true" />
            BLEUMOTION on LinkedIn
          </a>
        ) : null}
      </section>

      <section id="leadership" className="scroll-mt-24 border-t border-[var(--meadow-border)]">
        <div className="mx-auto max-w-[1120px] px-5 py-16">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
            Leadership
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--meadow-muted)]">
            Prior institutional roles described below are personal executive
            experience. They are not BLEUMOTION client assignments.
          </p>

          <div className="mt-14 space-y-20">
            {team.map((member) => (
              <article
                key={member.id}
                id={member.id}
                className="scroll-mt-28 grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14"
              >
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <span
                    aria-hidden="true"
                    className="mb-5 flex size-14 items-center justify-center rounded-[var(--meadow-radius-sm)] bg-[var(--meadow-wash)] text-lg font-semibold tracking-tight text-[var(--meadow-ink)]"
                  >
                    {initials(member.name)}
                  </span>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--meadow-accent)]">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--meadow-muted)]">
                    {member.summary}
                  </p>
                  <div className="mt-6 space-y-3 border-t border-[var(--meadow-border)] pt-5 text-sm">
                    {member.location ? (
                      <p className="flex items-center gap-2 text-[var(--meadow-muted)]">
                        <MapPin className="size-4 shrink-0" aria-hidden="true" />
                        {member.location}
                      </p>
                    ) : null}
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 break-all text-[var(--meadow-ink)] hover:text-[var(--meadow-accent)]"
                    >
                      <Mail className="size-4 shrink-0" aria-hidden="true" />
                      {member.email}
                    </a>
                    {member.phone ? (
                      <a
                        href={`tel:${member.phone.replace(/\s/g, "")}`}
                        className="flex items-center gap-2 text-[var(--meadow-ink)] hover:text-[var(--meadow-accent)]"
                      >
                        <Phone className="size-4 shrink-0" aria-hidden="true" />
                        {member.phone}
                      </a>
                    ) : null}
                    {member.linkedin ? (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[var(--meadow-ink)] hover:text-[var(--meadow-accent)]"
                      >
                        <Share2 className="size-4 shrink-0" aria-hidden="true" />
                        LinkedIn profile
                      </a>
                    ) : null}
                  </div>
                </div>

                <div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {member.highlights.map((highlight) => (
                      <div key={highlight.value} className="meadow-panel p-5">
                        <p className="font-heading text-2xl font-semibold tracking-tight text-[var(--meadow-accent)]">
                          {highlight.value}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--meadow-muted)]">
                          {highlight.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-10 space-y-5">
                    {member.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 48)}
                        className="leading-relaxed text-[var(--meadow-muted)]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <div className="mt-10">
                    <h4 className="meadow-kicker">Background</h4>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {member.credentials.map((credential) => (
                        <li
                          key={credential}
                          className="rounded-full border border-[var(--meadow-border)] px-3 py-1.5 text-sm text-[var(--meadow-muted)]"
                        >
                          {credential}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 pb-16">
        <div className="meadow-panel flex flex-col gap-4 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
            Connect with the BLEUMOTION team
          </h2>
          <Link to="/contact" className="meadow-btn shrink-0">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
