import { Link } from "react-router-dom"

import BrandLogo from "@/components/Logo"
import {
  Footer,
  FooterBottom,
  FooterColumn,
  FooterContent,
} from "@/components/ui/footer"
import { ModeToggle } from "@/components/ui/mode-toggle"
import { companyInfo, contacts, navLinks, socialLinks } from "@/config/site"

export default function SiteFooter() {
  return (
    <footer className="bg-background border-border/60 w-full border-t px-4">
      <div className="max-w-container mx-auto">
        <Footer>
          <FooterContent>
            <FooterColumn className="col-span-2 sm:col-span-3 md:col-span-1">
              <Link to="/" className="flex items-center gap-2">
                <BrandLogo size="md" variant="horizontal" />
              </Link>
              <p className="text-muted-foreground mt-3 text-sm">
                {companyInfo.name}
              </p>
              <p className="text-muted-foreground text-sm">
                {companyInfo.address}
              </p>
            </FooterColumn>
            <FooterColumn>
              <h3 className="text-md pt-1 font-semibold">Navigation</h3>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-muted-foreground text-sm hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </FooterColumn>
            <FooterColumn>
              <h3 className="text-md pt-1 font-semibold">Contact</h3>
              <a
                href={`mailto:${contacts.stephan.email}`}
                className="text-muted-foreground break-all text-sm hover:text-foreground"
              >
                {contacts.stephan.email}
              </a>
              <a
                href={`mailto:${contacts.sudip.email}`}
                className="text-muted-foreground break-all text-sm hover:text-foreground"
              >
                {contacts.sudip.email}
              </a>
              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground text-sm hover:text-foreground"
                >
                  LinkedIn
                </a>
              )}
            </FooterColumn>
          </FooterContent>
          <FooterBottom>
            <div>
              © {new Date().getFullYear()} BLEUMOTION. All rights reserved.
            </div>
            <ModeToggle />
          </FooterBottom>
        </Footer>
      </div>
    </footer>
  )
}
