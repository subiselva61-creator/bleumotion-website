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
    title: "Sovereign Advisory",
    shortTitle: "Sovereign Advisory",
    summary:
      "Strategic priorities, governance and FMI responsibilities — from policy ambition to institutional design and digital operating environments.",
    problem:
      "FMIs, exchanges and public sponsors need a clear line from policy ambition to institutional design: ownership, sequencing and modernisation away from legacy platforms.",
    approach:
      "Independent strategic assurance and institutional blueprints — requirements, market business cases, operating responsibilities and digitalisation readiness, including EU settlement pathways where relevant.",
    firstAssignment:
      "A strategy-to-execution diagnostic and sequenced roadmap.",
    outputs: [
      "Requirements baseline",
      "Market business case",
      "Institutional responsibilities",
      "Board decision gates",
      "Digitalisation readiness",
    ],
    icon: Building2,
  },
  {
    id: "global-custody",
    title: "Global Custody",
    shortTitle: "Global Custody",
    summary:
      "FMI and custodian access options, eligibility, participant workflows and the legal, tax, cash and FX dependencies that unlock international connectivity.",
    problem:
      "International access stalls when legal, tax, cash, FX and operating dependencies are unclear — or when links sit idle because workflows remain incomplete.",
    approach:
      "Custody and international-access readiness: access models, eligibility, participant journeys and the shift from legacy stacks toward digital settlement environments. We advise on connectivity; we do not operate infrastructure.",
    firstAssignment:
      "An international-access or custody-readiness assessment.",
    outputs: [
      "Access-option comparison",
      "Eligibility requirements",
      "Dependency map",
      "Workflow priorities",
      "Digital settlement notes",
    ],
    icon: Globe2,
  },
  {
    id: "funds-etf",
    title: "Funds & ETFs",
    shortTitle: "Funds & ETFs",
    summary:
      "Investment funds, ETFs, settlement, custody, asset servicing and cash workflows — clarified before operating models expand.",
    problem:
      "Demand for new post-trade or investment offerings often outpaces clarity on operating models, participant roles and cash workflows.",
    approach:
      "Demand-led service development and operating-model reviews for funds, ETFs and related post-trade services — clarifying responsibilities before implementation expands.",
    firstAssignment:
      "A service-development assessment or operating-model review.",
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
    title: "Restricted Assets",
    shortTitle: "Restricted Assets",
    summary:
      "Restricted or immobilised assets, sanctions-related custody, release mechanisms and asset exchanges — framed as assessment, not predetermined outcomes.",
    problem:
      "Restricted or immobilised assets raise custody, regulatory and operating questions that sit apart from day-to-day FMI modernisation.",
    approach:
      "A distinct advisory practice for sanctions-related custody, release mechanisms, exchanges and swaps — assessment and design support, not a predetermined legal or commercial outcome.",
    firstAssignment:
      "A bounded assessment of custody, regulatory and operating options.",
    outputs: [
      "Issue framing",
      "Regulatory considerations",
      "Sponsor decision points",
    ],
    icon: ShieldAlert,
  },
  {
    id: "programme-integration",
    title: "Programme Delivery",
    shortTitle: "Programme Delivery",
    summary:
      "Delivery governance, vendor selection, PMO, testing, participant readiness and milestones from assessment into execution.",
    problem:
      "Well-designed strategies fail when delivery governance, vendor choices, testing and participant readiness lack executive ownership.",
    approach:
      "Delivery structures for senior sponsors: programme governance, vendor-selection support, PMO discipline, testing plans, participant readiness and milestone tracking.",
    firstAssignment:
      "An implementation-readiness assessment or delivery-governance design.",
    outputs: [
      "Delivery governance",
      "Milestone plan",
      "Testing checklist",
      "Onboarding priorities",
    ],
    icon: Workflow,
  },
]
