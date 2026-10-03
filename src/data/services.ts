import type { LucideIcon } from "lucide-react"
import {
  Building2,
  Globe2,
  Layers,
  ShieldAlert,
  Workflow,
} from "lucide-react"

export interface ServiceArea {
  id: string
  title: string
  /** Condensed title for the in-page jump nav. */
  shortTitle: string
  summary: string
  problem: string
  approach: string
  firstAssignment: string
  outputs: string[]
  icon: LucideIcon
}

export const services: ServiceArea[] = [
  {
    id: "sovereign-fmi",
    title: "Sovereign financial-market infrastructure and CSD transformation",
    shortTitle: "Sovereign FMI & CSD",
    summary:
      "Help institutions assess strategic priorities, governance, institutional responsibilities and transformation requirements.",
    problem:
      "CSDs, exchanges and public sponsors often need a clear line from policy ambition to institutional design — including who owns what, which services matter next, and how board decisions should be sequenced.",
    approach:
      "BLEUMOTION provides independent strategic assurance and institutional blueprints. Work typically covers requirements baselines, market business cases, operating responsibilities, capital-market development priorities and, where relevant, international financial centre agendas — without assuming a single predetermined model.",
    firstAssignment:
      "A strategy-to-execution diagnostic and sequenced implementation roadmap.",
    outputs: [
      "Requirements baseline",
      "Market business case",
      "Institutional responsibilities",
      "Board decision gates",
    ],
    icon: Building2,
  },
  {
    id: "global-custody",
    title: "Global custody and international access",
    shortTitle: "Global custody",
    summary:
      "Map ICSD and global-custodian access options, eligibility, account requirements, participant workflows, and legal, tax, cash and FX dependencies.",
    problem:
      "International access programmes stall when legal, tax, cash, FX and operating dependencies are unclear — or when existing links are under-used because participant workflows are incomplete.",
    approach:
      "We help senior teams assess custody and international-access readiness: access models, eligibility and account requirements, participant journeys, and the operating changes needed to use established infrastructure effectively. BLEUMOTION advises on connectivity; it does not launch or operate a new ICSD.",
    firstAssignment:
      "An international-access or custody-readiness assessment.",
    outputs: [
      "Access-option comparison",
      "Eligibility and account requirements",
      "Dependency map (legal, tax, cash, FX)",
      "Participant workflow priorities",
    ],
    icon: Globe2,
  },
  {
    id: "funds-etf",
    title: "Funds, ETFs and post-trade services",
    shortTitle: "Funds & post-trade",
    summary:
      "Cover investment funds, ETFs, settlement, custody, asset servicing, participants and cash workflows.",
    problem:
      "Demand for new post-trade or investment-service offerings often outpaces clarity on operating models, participant roles and cash workflows.",
    approach:
      "We support demand-led service development and operating-model reviews for funds, ETFs and related post-trade services — clarifying settlement, custody, asset servicing and cash responsibilities before implementation expands.",
    firstAssignment:
      "A demand-led service-development assessment or operating-model review.",
    outputs: [
      "Workflow maps",
      "Service priorities",
      "Operating responsibilities",
      "Adoption measures",
    ],
    icon: Layers,
  },
  {
    id: "restricted-assets",
    title: "Frozen and restricted assets",
    shortTitle: "Restricted assets",
    summary:
      "Advisory on restricted or immobilised assets, sanctions-related custody, release mechanisms, asset exchanges and swaps, plus regulatory and operating questions.",
    problem:
      "Restricted or immobilised assets raise complex custody, regulatory and operating questions that sit apart from day-to-day FMI modernisation programmes.",
    approach:
      "This is a distinct advisory practice. BLEUMOTION helps institutions examine sanctions-related custody, release mechanisms, asset exchanges and swaps, and the associated regulatory and operating questions. Engagements are framed as assessment and design support — not as a predetermined legal or commercial outcome.",
    firstAssignment:
      "A bounded assessment of custody, regulatory and operating options for a defined restricted-asset question.",
    outputs: [
      "Issue framing and option set",
      "Regulatory and operating considerations",
      "Decision points for sponsors",
    ],
    icon: ShieldAlert,
  },
  {
    id: "programme-integration",
    title: "Executive programme integration",
    shortTitle: "Programme delivery",
    summary:
      "Delivery governance, vendor-selection support, PMO, testing, participant readiness and implementation milestones.",
    problem:
      "Even well-designed strategies fail when delivery governance, vendor choices, testing and participant readiness are not owned with executive discipline.",
    approach:
      "We help senior sponsors put delivery structures in place: programme governance, vendor-selection support, PMO discipline, testing plans, participant readiness and milestone tracking from assessment into execution.",
    firstAssignment:
      "An implementation-readiness assessment or delivery-governance design.",
    outputs: [
      "Delivery governance model",
      "Milestone plan",
      "Testing and readiness checklist",
      "Participant onboarding priorities",
    ],
    icon: Workflow,
  },
]
