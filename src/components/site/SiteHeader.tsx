import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"

import BrandLogo from "@/components/Logo"
import { ModeToggle } from "@/components/ui/mode-toggle"
import { cn } from "@/lib/utils"
import { navLinks } from "@/config/site"

function isActivePath(pathname: string, path: string) {
  if (path === "/") return pathname === "/"
  return pathname === path || pathname.startsWith(`${path}/`)
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-transparent px-3 pt-3 sm:px-4 sm:pt-4">
      {/* Outer shell clips glass to the pill — backdrop-filter alone ignores radius */}
      <div
        className={cn(
          "pointer-events-auto relative isolate mx-auto max-w-[1120px] overflow-hidden rounded-[1.35rem] border shadow-[0_18px_50px_-28px_rgba(8,16,42,0.45)] transition-[border-color,box-shadow] duration-300",
          "border-white/30 dark:border-white/14",
          scrolled || open
            ? "border-white/45 shadow-[0_22px_60px_-24px_rgba(8,16,42,0.55)] dark:border-white/20"
            : "shadow-[0_14px_40px_-28px_rgba(8,16,42,0.35)]"
        )}
        style={{ clipPath: "inset(0 round 1.35rem)" }}
      >
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10 rounded-[1.35rem] backdrop-blur-2xl transition-[background] duration-300",
            "bg-white/40 dark:bg-white/10",
            scrolled || open ? "bg-white/55 dark:bg-white/[0.14]" : null
          )}
        />
        <div className="relative flex h-[3.65rem] items-center justify-between gap-3 px-3 sm:h-16 sm:gap-4 sm:px-4">
          <Link to="/" className="shrink-0" aria-label="BLEUMOTION home">
            <BrandLogo size="sm" variant="horizontal" />
          </Link>

          <nav
            className="hidden items-center gap-0.5 md:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm transition-colors",
                  isActivePath(pathname, link.path)
                    ? "bg-white/55 font-semibold text-[var(--meadow-ink)] shadow-sm dark:bg-white/10 dark:text-[var(--meadow-ink)]"
                    : "text-[var(--meadow-muted)] hover:bg-white/25 hover:text-[var(--meadow-ink)] dark:hover:bg-white/8"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ModeToggle compact />
            <Link to="/contact" className="meadow-btn hidden sm:inline-flex">
              Get in Touch
            </Link>
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/20 md:hidden dark:bg-white/5"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobile-nav"
            className="relative border-t border-white/15 px-3 pb-3 md:hidden dark:border-white/10"
          >
            <nav className="flex flex-col gap-1 pt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "rounded-xl px-3 py-3 text-base",
                    isActivePath(pathname, link.path)
                      ? "bg-white/50 font-semibold dark:bg-white/10"
                      : "text-[var(--meadow-muted)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/contact" className="meadow-btn mt-1 w-full">
                Get in Touch
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  )
}
