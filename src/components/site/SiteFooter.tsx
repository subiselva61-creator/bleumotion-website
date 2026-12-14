import { Link } from "react-router-dom"

import BrandLogo from "@/components/Logo"
import { companyInfo, contacts, navLinks, socialLinks } from "@/config/site"

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--meadow-border)] px-5 pt-14 pb-8">
      <div className="mx-auto grid max-w-[1120px] gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <BrandLogo size="md" variant="horizontal" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--meadow-muted)]">
            Independent executive advisory for financial markets and financial
            market infrastructure.
          </p>
          <p className="mt-3 text-sm text-[var(--meadow-muted)]">
            {companyInfo.name}
            <br />
            {companyInfo.address}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[var(--meadow-accent)] uppercase">
            Navigation
          </h3>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-sm text-[var(--meadow-muted)] hover:text-[var(--meadow-ink)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[var(--meadow-accent)] uppercase">
            Contact
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={`mailto:${contacts.stephan.email}`}
                className="break-all text-[var(--meadow-muted)] hover:text-[var(--meadow-ink)]"
              >
                {contacts.stephan.email}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contacts.sudip.email}`}
                className="break-all text-[var(--meadow-muted)] hover:text-[var(--meadow-ink)]"
              >
                {contacts.sudip.email}
              </a>
            </li>
            {socialLinks.linkedin ? (
              <li>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--meadow-muted)] hover:text-[var(--meadow-ink)]"
                >
                  LinkedIn
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div
        className="mx-auto mt-12 max-w-[1120px] overflow-hidden text-[clamp(2.5rem,12vw,7rem)] leading-none font-semibold tracking-tight text-[color-mix(in_oklab,var(--meadow-accent)_18%,transparent)] select-none"
        aria-hidden="true"
      >
        BLEUMOTION
      </div>
      <div className="mx-auto mt-6 flex max-w-[1120px] flex-wrap items-center justify-between gap-3 border-t border-[var(--meadow-border)] pt-5 text-xs text-[var(--meadow-muted)]">
        <span>© {new Date().getFullYear()} BLEUMOTION. All rights reserved.</span>
      </div>
    </footer>
  )
}
