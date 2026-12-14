export const companyInfo = {
  name: "BLEUMOTION – FZCO",
  address: "Dubai Silicon Oasis, Dubai, UAE",
  established: "2023",
  ownership: "Privately held",
  sector: "Financial Markets",
}

export const contacts = {
  stephan: {
    name: "Stephan Pouyat",
    role: "Founder & CEO",
    email: "stephan.pouyat@bleumotion.com",
  },
  sudip: {
    name: "Sudip Chatterjee",
    role: "Senior Financial Markets Expert",
    email: "sudip.chatterjee@bleumotion.com",
  },
} as const

/** Primary mailto target for the contact form */
export const contactEmail = contacts.stephan.email

export const logo = {
  /** Full vertical lockup (legacy). Prefer mark + wordmark. */
  src: "/logo-brand.png",
  mark: "/logo-mark.png",
  wordmark: "/logo-wordmark.png",
  alt: "BLEUMOTION logo",
}

export const socialLinks = {
  linkedin: "https://www.linkedin.com/company/bleumotion/",
  x: null as string | null,
}

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Perspective", path: "/market-infrastructure" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
] as const
