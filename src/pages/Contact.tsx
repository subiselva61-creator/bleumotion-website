import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import {
  MapPin,
  Building,
  Mail,
  Share2,
  Landmark,
  Handshake,
  Scale,
  Building2,
} from "lucide-react"
import Hero from "@/components/sections/hero/default"
import Items from "@/components/sections/items/default"
import FAQ from "@/components/sections/faq/default"
import { Section } from "@/components/ui/section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import BrandLogo from "@/components/Logo"
import {
  companyInfo,
  contactEmail,
  contacts,
  socialLinks,
} from "@/config/site"

export default function Contact() {
  const [formError, setFormError] = useState<string | null>(null)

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
    const name = data.get("name") as string
    const organization = data.get("organization") as string
    const email = data.get("email") as string
    const message = data.get("message") as string

    const subject = encodeURIComponent(
      `BLEUMOTION inquiry from ${name}${organization ? ` (${organization})` : ""}`
    )
    const body = encodeURIComponent(
      `Name: ${name}\nOrganization: ${organization}\nEmail: ${email}\n\n${message}`
    )

    window.location.href = `mailto:${contactEmail}?cc=${encodeURIComponent(contacts.sudip.email)}&subject=${subject}&body=${body}`
  }

  return (
    <>
      <Hero
        badge={
          <Badge
            variant="outline"
            className="animate-appear border-brand/40 text-brand"
          >
            <span className="text-brand/90">Contact</span>
          </Badge>
        }
        title="Get in touch"
        description="Whether you lead a CSD, exchange, central bank, public sponsor or institutional investor programme, we welcome a focused conversation about your next decision."
        buttons={false}
        mockup={false}
        className="pb-12 sm:pb-16 md:pb-20"
      />

      <Items
        title="Who typically reaches out"
        items={[
          {
            title: "CSD & exchange executives",
            description:
              "Strategy, operating design, international access and delivery programmes.",
            icon: <Building2 className="size-5 stroke-1" />,
          },
          {
            title: "Central banks & regulators",
            description:
              "Governance, market-structure choices and institutional responsibilities.",
            icon: <Scale className="size-5 stroke-1" />,
          },
          {
            title: "Governments & public sponsors",
            description:
              "Capital-market objectives that need institutional design and execution support.",
            icon: <Landmark className="size-5 stroke-1" />,
          },
          {
            title: "Financial institutions & investors",
            description:
              "Custody, access and post-trade questions that affect participation.",
            icon: <Handshake className="size-5 stroke-1" />,
          },
        ]}
      />

      <Section>
        <div className="max-w-container mx-auto grid gap-6 md:grid-cols-2">
          <Card className="surface-card ring-0">
            <CardHeader>
              <CardTitle>Send a message</CardTitle>
              <CardDescription>
                Opens your email client to {contacts.stephan.email}, with{" "}
                {contacts.sudip.email} copied.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1 block text-sm font-medium"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="border-input bg-background focus:ring-ring w-full rounded-md border px-4 py-3 text-sm focus:ring-2 focus:outline-none"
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
                    className="border-input bg-background focus:ring-ring w-full rounded-md border px-4 py-3 text-sm focus:ring-2 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1 block text-sm font-medium"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="border-input bg-background focus:ring-ring w-full rounded-md border px-4 py-3 text-sm focus:ring-2 focus:outline-none"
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
                    className="border-input bg-background focus:ring-ring w-full resize-y rounded-md border px-4 py-3 text-sm focus:ring-2 focus:outline-none"
                  />
                </div>
                {formError && (
                  <p className="text-destructive text-sm" role="alert">
                    {formError}
                  </p>
                )}
                <Button type="submit" variant="default" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="surface-card flex flex-col justify-center ring-0">
            <CardHeader>
              <BrandLogo size="lg" variant="horizontal" className="mb-2" />
              <CardTitle>Direct contacts</CardTitle>
              <CardDescription>
                Prefer email? Reach the principals directly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Building className="text-brand mt-0.5 size-5 shrink-0" />
                <p className="text-muted-foreground">{companyInfo.name}</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-brand mt-0.5 size-5 shrink-0" />
                <p className="text-muted-foreground">{companyInfo.address}</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="text-brand mt-0.5 size-5 shrink-0" />
                <div className="space-y-2">
                  <div>
                    <p className="text-sm font-medium">{contacts.stephan.name}</p>
                    <a
                      href={`mailto:${contacts.stephan.email}`}
                      className="text-muted-foreground hover:text-foreground break-all text-sm"
                    >
                      {contacts.stephan.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{contacts.sudip.name}</p>
                    <a
                      href={`mailto:${contacts.sudip.email}`}
                      className="text-muted-foreground hover:text-foreground break-all text-sm"
                    >
                      {contacts.sudip.email}
                    </a>
                  </div>
                </div>
              </div>
              {socialLinks.linkedin && (
                <div className="flex items-start gap-3">
                  <Share2 className="text-brand mt-0.5 size-5 shrink-0" />
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground text-sm"
                  >
                    BLEUMOTION on LinkedIn
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </Section>

      <FAQ
        title="Frequently asked questions"
        items={[
          {
            question: "What does BLEUMOTION do?",
            answer: (
              <p className="text-muted-foreground mb-4 max-w-[640px]">
                BLEUMOTION is an independent executive advisory firm. We help
                institutions assess, design and deliver sovereign
                financial-market infrastructure, global custody arrangements,
                post-trade services and related transformation programmes.
              </p>
            ),
          },
          {
            question:
              "Is BLEUMOTION a bank or market infrastructure operator?",
            answer: (
              <p className="text-muted-foreground mb-4 max-w-[640px]">
                No. BLEUMOTION does not operate a depository, bank or trading
                venue. We provide independent advice to the institutions that
                own those agendas.
              </p>
            ),
          },
          {
            question: "How should we start a conversation?",
            answer: (
              <p className="text-muted-foreground mb-4 max-w-[640px]">
                Email Stephan or Sudip directly, or use the form above. A short
                note on your institution, the decision you need to support and
                the desired outcome is enough to begin.
              </p>
            ),
          },
        ]}
      />

      <Section>
        <p className="text-muted-foreground mx-auto max-w-3xl text-center text-sm">
          For service detail, see{" "}
          <Link
            to="/services"
            className="text-foreground font-medium underline-offset-4 hover:underline"
          >
            Services
          </Link>
          . For firm background, see{" "}
          <Link
            to="/about"
            className="text-foreground font-medium underline-offset-4 hover:underline"
          >
            About
          </Link>
          .
        </p>
      </Section>
    </>
  )
}
