import CardNav, {
  type CardNavItem,
  type CardNavPrimaryLink,
} from "@/components/site/CardNav"
import BrandLogo from "@/components/Logo"
import { ModeToggle } from "@/components/ui/mode-toggle"
import { contacts, socialLinks } from "@/config/site"

const primaryLinks: CardNavPrimaryLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Market Infrastructure", href: "/market-infrastructure" },
  { label: "Team", href: "/team" },
  { label: "About", href: "/about" },
]

const cardNavItems: CardNavItem[] = [
  {
    label: "About",
    links: [
      { label: "The firm", href: "/about", ariaLabel: "About BLEUMOTION" },
      {
        label: "Our team",
        href: "/team",
        ariaLabel: "Meet the BLEUMOTION team",
      },
      {
        label: "Market infrastructure",
        href: "/market-infrastructure",
        ariaLabel: "Market infrastructure perspective",
      },
    ],
  },
  {
    label: "Services",
    links: [
      {
        label: "All services",
        href: "/services",
        ariaLabel: "All advisory services",
      },
      {
        label: "Sovereign FMI & CSD",
        href: "/services#sovereign-fmi",
        ariaLabel: "Sovereign FMI and CSD transformation",
      },
      {
        label: "Global custody",
        href: "/services#global-custody",
        ariaLabel: "Global custody and international access",
      },
      {
        label: "Programme delivery",
        href: "/services#programme-integration",
        ariaLabel: "Executive programme integration",
      },
    ],
  },
  {
    label: "Contact",
    links: [
      { label: "Get in touch", href: "/contact", ariaLabel: "Contact page" },
      {
        label: contacts.stephan.name,
        href: `mailto:${contacts.stephan.email}`,
        ariaLabel: `Email ${contacts.stephan.name}`,
      },
      ...(socialLinks.linkedin
        ? [
            {
              label: "LinkedIn",
              href: socialLinks.linkedin,
              ariaLabel: "BLEUMOTION on LinkedIn",
              external: true,
            },
          ]
        : []),
    ],
  },
]

export default function SiteNavbar() {
  return (
    <CardNav
      logo={<BrandLogo size="sm" variant="horizontal" />}
      items={cardNavItems}
      primaryLinks={primaryLinks}
      ctaLabel="Get in Touch"
      ctaHref="/contact"
      ease="power3.out"
      trailing={<ModeToggle compact />}
    />
  )
}
