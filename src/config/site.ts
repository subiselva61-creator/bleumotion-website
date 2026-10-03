export const companyInfo = {
  name: "BLEUMOTION – FZCO",
  address: "Dubai Silicon Oasis, Dubai, UAE",
  established: "2023",
  ownership: "Privately held",
  sector: "Capital Markets",
}

export const contacts = {
  stephan: {
    name: "Stephan Pouyat",
    role: "Founder & CEO",
    email: "stephan.pouyat@bleumotion.com",
  },
  sudip: {
    name: "Sudip Chatterjee",
    role: "Senior Capital Markets Expert",
    email: "Sudip.chaterjee@bleumotion.com",
  },
} as const

/** Primary mailto target for the contact form */
export const contactEmail = contacts.stephan.email

export const logo = {
  src: "/logo-brand.png",
  alt: "BLEUMOTION logo",
}

export const socialLinks = {
  linkedin: "https://www.linkedin.com/company/bleumotion/",
  x: null as string | null,
}

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Market Infrastructure", path: "/market-infrastructure" },
  { label: "About", path: "/about" },
  { label: "Team", path: "/team" },
  { label: "Contact", path: "/contact" },
] as const
