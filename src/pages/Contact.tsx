import { useEffect, useState, type FormEvent } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { MapPin, Building, Mail, Share2 } from "lucide-react"
import BrandLogo from "@/components/Logo"
import {
  companyInfo,
  contactEmail,
  contacts,
  socialLinks,
} from "@/config/site"

export default function Contact() {
  const [searchParams] = useSearchParams()
  const [formError, setFormError] = useState<string | null>(null)
  const [emailPrefill, setEmailPrefill] = useState("")

  useEffect(() => {
    const fromQuery = searchParams.get("email")
    if (fromQuery) setEmailPrefill(fromQuery)
  }, [searchParams])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormError(null)

    if (!contactEmail) {
      setFormError(
        "Please email us directly using the addresses listed on this page."
      )
      return
    }

    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const organization = String(data.get("organization") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()

    if (!name || !email || !message) {
      setFormError("Please complete name, email and message before sending.")
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Please enter a valid email address.")
      return
    }

    const subject = encodeURIComponent(
      `BLEUMOTION inquiry from ${name}${organization ? ` (${organization})` : ""}`
    )
    const body = encodeURIComponent(
      `Name: ${name}\nOrganization: ${organization}\nEmail: ${email}\n\n${message}`
    )

    window.location.href = `mailto:${contactEmail}?cc=${encodeURIComponent(contacts.sudip.email)}&subject=${subject}&body=${body}`
  }

  const inputClass =
    "w-full rounded-[var(--meadow-radius-sm)] border border-[var(--meadow-border)] bg-[var(--meadow-panel)] px-4 py-3 text-sm text-[var(--meadow-ink)] outline-none focus:ring-2 focus:ring-[var(--meadow-accent)]"

  return (
    <div>
      <section className="meadow-hero-band">
        <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-5 px-5 pt-16 pb-24">
          <p className="meadow-kicker">Contact</p>
          <h1 className="font-heading max-w-2xl text-4xl font-semibold tracking-tight text-[var(--meadow-ink)] sm:text-5xl">
            Get in touch
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[var(--meadow-muted)]">
            Whether you lead an FMI, exchange, central bank, public sponsor or
            institutional investor programme, we welcome a focused conversation
            about your next decision.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[720px] px-5 py-12">
        <h2 className="font-heading text-2xl font-semibold">
          Who typically reaches out
        </h2>
        <ul className="mt-6">
          {[
            {
              title: "FMI & exchange executives",
              description:
                "Strategy, operating design, international access and delivery programmes.",
            },
            {
              title: "Central banks & regulators",
              description:
                "Governance, market-structure choices and institutional responsibilities.",
            },
            {
              title: "Governments & public sponsors",
              description:
                "Financial-market objectives that need institutional design and execution support.",
            },
            {
              title: "Financial institutions & investors",
              description:
                "Custody, access and post-trade questions that affect participation.",
            },
          ].map((item) => (
            <li key={item.title} className="meadow-list-row">
              <p className="font-heading font-semibold">{item.title}</p>
              <p className="mt-1 text-sm text-[var(--meadow-muted)]">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-[1120px] gap-12 px-5 py-8 lg:grid-cols-2 lg:pb-16">
        <div className="meadow-panel p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-semibold">Send a message</h2>
          <p className="mt-2 text-sm text-[var(--meadow-muted)]">
            Opens your email client to {contacts.stephan.email}, with{" "}
            {contacts.sudip.email} copied.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                autoComplete="name"
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="organization"
                className="mb-1 block text-sm font-medium"
              >
                Organization
              </label>
              <input
                type="text"
                id="organization"
                name="organization"
                autoComplete="organization"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                value={emailPrefill}
                onChange={(e) => setEmailPrefill(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className={inputClass}
              />
            </div>
            {formError ? (
              <p className="text-destructive text-sm" role="alert">
                {formError}
              </p>
            ) : null}
            <button type="submit" className="meadow-btn">
              Send Message
            </button>
          </form>
        </div>

        <div>
          <BrandLogo size="lg" variant="horizontal" className="mb-6" />
          <h2 className="font-heading text-2xl font-semibold">
            Direct contacts
          </h2>
          <p className="mt-2 text-sm text-[var(--meadow-muted)]">
            Prefer email? Reach the principals directly.
          </p>
          <div className="mt-8 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <Building className="mt-0.5 size-5 shrink-0 text-[var(--meadow-accent)]" />
              <p className="text-[var(--meadow-muted)]">{companyInfo.name}</p>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-[var(--meadow-accent)]" />
              <p className="text-[var(--meadow-muted)]">{companyInfo.address}</p>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-[var(--meadow-accent)]" />
              <div className="space-y-3">
                <div>
                  <p className="font-medium">{contacts.stephan.name}</p>
                  <a
                    href={`mailto:${contacts.stephan.email}`}
                    className="break-all text-[var(--meadow-muted)] hover:text-[var(--meadow-ink)]"
                  >
                    {contacts.stephan.email}
                  </a>
                </div>
                <div>
                  <p className="font-medium">{contacts.sudip.name}</p>
                  <a
                    href={`mailto:${contacts.sudip.email}`}
                    className="break-all text-[var(--meadow-muted)] hover:text-[var(--meadow-ink)]"
                  >
                    {contacts.sudip.email}
                  </a>
                </div>
              </div>
            </div>
            {socialLinks.linkedin ? (
              <div className="flex items-start gap-3">
                <Share2 className="mt-0.5 size-5 shrink-0 text-[var(--meadow-accent)]" />
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--meadow-muted)] hover:text-[var(--meadow-ink)]"
                >
                  BLEUMOTION on LinkedIn
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[720px] px-5 pb-16">
        <p className="text-center text-sm text-[var(--meadow-muted)]">
          For service detail, see{" "}
          <Link
            to="/services"
            className="font-medium text-[var(--meadow-ink)] underline-offset-4 hover:underline"
          >
            Services
          </Link>
          . For firm background, see{" "}
          <Link
            to="/about"
            className="font-medium text-[var(--meadow-ink)] underline-offset-4 hover:underline"
          >
            About
          </Link>
          .
        </p>
      </section>
    </div>
  )
}
