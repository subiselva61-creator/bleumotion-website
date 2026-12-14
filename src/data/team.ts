import { contacts } from "@/config/site"

export interface TeamHighlight {
  value: string
  label: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  email: string
  phone?: string
  linkedin?: string
  location?: string
  /** One-line positioning statement used under the name. */
  summary: string
  /** Full biography, in reading order. */
  paragraphs: string[]
  highlights: TeamHighlight[]
  credentials: string[]
}

export const team: TeamMember[] = [
  {
    id: "stephan-pouyat",
    name: contacts.stephan.name,
    role: "Founder & CEO",
    email: contacts.stephan.email,
    location: "Brussels & Dubai",
    summary:
      "Guides governments, financial institutions and market infrastructures through complex transformations in financial markets, post-trade ecosystems, sanctions-related securities matters and financial stability frameworks.",
    paragraphs: [
      "Through BLEUMOTION, Stephan provides strategic counsel to Heads of State, Ministers of Finance and Central Bank Governors, helping them modernise financial architecture, strengthen sovereign liquidity and redesign national and regional financial market infrastructures.",
      "His leadership at BLEUMOTION is the result of a distinguished international career spanning more than three decades. Trained as an engineer in Switzerland, he founded his first company at age 25 after moving to the United States, establishing early on an entrepreneurial mindset and global perspective.",
      "He spent 20 years at Euroclear, one of the world's largest financial market infrastructures, with €42 trillion held in custody, where he became a central architect of the organisation's global strategic evolution — rising through the ranks to lead group strategy, product expansion, digital transformation and M&A. He played a pivotal role in transforming Euroclear from a post-trade utility into a strategic powerhouse, created the Global Capital Markets unit, expanded Euroclear's international footprint, and forged influential relationships with the World Bank, the World Economic Forum and leading global asset managers.",
      "Stephan was instrumental in Europe's ETF revolution, collaborating closely with BlackRock and others as the market grew from $250 billion to $3 trillion in less than ten years. He also elevated Euroclear's funds business into one of the most productive portfolios in Europe, leading the full acquisition of MFEX. His crisis-leadership record spans the Greek and Argentine restructurings, the Venezuela petrodollar crisis, and helping stabilise Euroclear during the collapse of Lehman Brothers.",
      "Today, Stephan is recognised globally as a leading expert in financial market infrastructures (FMI), financial markets and expert-witness testimony. He is also a guest member of the G30 (Group of Thirty), contributing high-level insight on systemic stability and cross-border market development.",
      "In 2013 he created Green Powerhouse, a financial market infrastructure designed to channel capital at scale from the global north to the global south — accelerating the green energy transition, including solar infrastructure, and strengthening Africa's agro-industrial value chains, with cashew as a key leading product, through advanced financial engineering and large-scale investment structuring.",
    ],
    highlights: [
      { value: "20 years", label: "at Euroclear, leading group strategy, product, digital transformation and M&A" },
      { value: "€42 trillion", label: "held in custody at Euroclear, one of the world's largest FMIs" },
      { value: "$250bn → $3tn", label: "Europe's ETF market growth he helped drive, in under ten years" },
      { value: "G30", label: "Guest member of the Group of Thirty" },
    ],
    credentials: [
      "Alumnus of EPFL and Harvard Business School",
      "Trained as an engineer in Switzerland",
      "Board of Advisors, inCadense Corp",
      "Based between Brussels and Dubai",
    ],
  },
  {
    id: "sudip-chatterjee",
    name: contacts.sudip.name,
    role: "Senior Financial Markets Expert · Sustainable Finance Leader",
    email: contacts.sudip.email,
    phone: "+32 472 787139",
    linkedin: "https://www.linkedin.com/in/sudipchatterjeebelgium",
    summary:
      "A seasoned finance professional with over 25 years of international experience in financial markets, sustainable finance and strategic investment structuring.",
    paragraphs: [
      "As Head of Global Capital Markets at Euroclear, Sudip played a pivotal role in connecting emerging and frontier local financial markets to global investors, advising the COP28 team in launching the $30 million ALTERRA green energy fund and SME financing to support renewable-energy development across Sub-Saharan Africa and advance the UN Sustainable Development Goals.",
      "He has a proven track record in designing innovative financial instruments — notably the i-Link solution for connecting small and medium-sized financial markets to the international marketplace, new issuance collateralised (NIColla) securities, and digital green-bond distribution and settlement through a DLT platform.",
      "His financial-market work reduced sovereign borrowing costs in emerging markets by an average of 28 basis points — comparable to a sovereign credit-rating upgrade. His leadership drove significant P&L growth for the Euroclear business line (12% CAGR) and enhanced market access through cross-border investment frameworks in Panama, Peru, the UAE and Saudi Arabia.",
      "His strategic influence extends to high-level engagements with finance ministers, central bank governors and international finance institutions, contributing to systemic financial-market reforms and sustainable investment flows. As a public speaker, Sudip has shared insights at World Bank and Euromoney events, further establishing his thought leadership.",
      "His core competencies span financial analysis, regulatory relationships, project finance, stakeholder engagement and sustainable investment strategies. Multilingual in English, French and Spanish, he brings a global perspective, strong team skills and a passion for leveraging finance to drive development impact.",
      "At BLEUMOTION, Sudip continues his mission of aligning financial markets with global sustainability goals.",
    ],
    highlights: [
      { value: "25+ years", label: "international experience in financial markets and sustainable finance" },
      { value: "28 bps", label: "average reduction in emerging-market sovereign borrowing costs" },
      { value: "12% CAGR", label: "P&L growth for the Euroclear business line he led" },
      { value: "$30 million", label: "ALTERRA green energy fund, advising the COP28 team" },
    ],
    credentials: [
      "Postgraduate Degree in Management",
      "Bachelor's degree in Civil Engineering, India",
      "Certified in Quality Management (ASQ)",
      "Public communication (Toastmasters)",
      "Multilingual: English, French and Spanish",
    ],
  },
]
