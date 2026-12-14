import { useNavigate } from "react-router-dom"
import LilacMeadowLanding from "@/components/ui/lilac-meadow-landing"
import { navLinks, socialLinks, contacts } from "@/config/site"

export default function Home() {
  const navigate = useNavigate()

  return (
    <LilacMeadowLanding
      chrome={false}
      showCalculator={false}
      brand="BLEUMOTION"
      tokenName="BLEUMOTION"
      ticker="BLM"
      palette="cornflower"
      theme="auto"
      height="auto"
      logo={
        <img
          src="/logo-mark.png"
          alt=""
          className="h-[18px] w-auto"
          aria-hidden="true"
        />
      }
      nav={navLinks.map((l) => ({ label: l.label, href: l.path }))}
      cta={{ label: "Get in Touch", href: "/contact" }}
      hero={{
        title: "Independent advice\nfor financial markets",
        subtitle:
          "BLEUMOTION helps FMIs, exchanges, central banks, regulators, governments and institutional investors turn financial-market objectives into institutional design, operating services and practical international connectivity.",
        action: { label: "Explore Services", href: "/services" },
      }}
      intro={{
        title: "What is BLEUMOTION?",
        body: "An independent executive advisory firm focused on financial markets, including management of pre- and post-trade financial market infrastructure, evolving market regulations, global custody and payment systems administration, and complex cross-border capital flows across markets.",
        action: { label: "About the firm", href: "/about" },
      }}
      features={[
        {
          title: "Institutional\ndesign",
          body: "Requirements, responsibilities and board-ready decision frameworks for financial market infrastructures.",
          visual: "flower",
        },
        {
          title: "Custody &\ndigitalisation",
          body: "International access, global custody readiness, and the path from legacy systems to digital operating environments.",
          visual: "peg",
        },
        {
          title: "Disciplined\ndelivery",
          body: "Programme governance, vendor selection and implementation milestones from assessment into execution.",
          visual: "autopilot",
        },
      ]}
      backers={[]}
      useCasesCopy={{
        kicker: "Who we advise",
        title: "Institutions we support",
        body: "Senior decision-makers across public and private market infrastructure agendas.",
      }}
      useCases={[
        {
          id: "fmi",
          title: "FMIs & exchanges",
          body: "Strategic priorities, operating design and international connectivity for financial market infrastructures — including digitalisation and EU settlement platform readiness.",
          action: { label: "View services", href: "/services" },
          art: "temple",
        },
        {
          id: "public",
          title: "Central banks & governments",
          body: "Governance, institutional responsibilities and market-structure decisions with clear decision gates — translating policy ambition into executable programmes.",
          action: { label: "Talk to us", href: "/contact" },
          art: "blocks",
        },
        {
          id: "investors",
          title: "Institutions & investors",
          body: "Practical access, custody and post-trade questions that affect participation and outcomes across jurisdictions.",
          action: { label: "Read the perspective", href: "/market-infrastructure" },
          art: "vault",
        },
      ]}
      faqCopy={{
        kicker: "FAQ",
        title: "Questions, answered",
        body: "A short orientation before a first conversation.",
      }}
      faqs={[
        {
          q: "What does BLEUMOTION do?",
          a: "BLEUMOTION is an independent executive advisory firm focused on financial markets, FMI, global custody, payment systems and cross-border connectivity — from assessment into delivery.",
        },
        {
          q: "Is BLEUMOTION a bank or market infrastructure operator?",
          a: "No. BLEUMOTION does not operate a depository, bank or trading venue. We provide independent advice to the institutions that own those agendas.",
        },
        {
          q: "How should we start a conversation?",
          a: `Email ${contacts.stephan.name} or ${contacts.sudip.name} directly, or use the contact form. A short note on your institution, the decision you need to support and the desired outcome is enough to begin.`,
        },
      ]}
      join={{
        title: "Ready to discuss a mandate?",
        body: "Share your email and we will follow up — or go straight to the contact page for a fuller note.",
        placeholder: "you@institution.com",
        action: "Get in Touch",
        success: "Thanks — open your mail client if it does not appear, or visit Contact.",
      }}
      onJoin={async (email) => {
        navigate(`/contact?email=${encodeURIComponent(email)}`)
      }}
      tagline="Independent executive advisory for financial markets and FMI."
      columns={[
        {
          title: "Explore",
          links: [
            { label: "Services", href: "/services" },
            { label: "Perspective", href: "/market-infrastructure" },
            { label: "About", href: "/about" },
          ],
        },
        {
          title: "Contact",
          links: [
            { label: "Get in touch", href: "/contact" },
            ...(socialLinks.linkedin
              ? [{ label: "LinkedIn", href: socialLinks.linkedin }]
              : []),
          ],
        },
      ]}
      socials={[]}
      legal={[]}
      copyright={`© ${new Date().getFullYear()} BLEUMOTION. All rights reserved.`}
    />
  )
}
