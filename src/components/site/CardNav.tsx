import {
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import { Link, useLocation } from "react-router-dom"
import { gsap } from "gsap"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

export type CardNavLink = {
  label: string
  href: string
  ariaLabel: string
  external?: boolean
}

export type CardNavItem = {
  label: string
  links: CardNavLink[]
}

export type CardNavPrimaryLink = {
  label: string
  href: string
}

export interface CardNavProps {
  logo: ReactNode
  items: CardNavItem[]
  /** Inline links shown on desktop */
  primaryLinks?: CardNavPrimaryLink[]
  className?: string
  ease?: string
  ctaLabel?: string
  ctaHref?: string
  /** Optional control rendered left of the CTA (e.g. ModeToggle) */
  trailing?: ReactNode
}

const BAR_HEIGHT = 64

function isInternalHref(href: string) {
  return href.startsWith("/") || href.startsWith("#")
}

function isActivePath(pathname: string, path: string) {
  if (path === "/") return pathname === "/"
  return pathname === path || pathname.startsWith(`${path}/`)
}

export default function CardNav({
  logo,
  items,
  primaryLinks = [],
  className = "",
  ease = "power3.out",
  ctaLabel = "Get in Touch",
  ctaHref = "/contact",
  trailing,
}: CardNavProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const navRef = useRef<HTMLDivElement | null>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const { pathname } = useLocation()

  const calculateHeight = () => {
    const navEl = navRef.current
    if (!navEl) return 280

    const contentEl = navEl.querySelector(
      ".card-nav-content"
    ) as HTMLElement | null
    if (!contentEl) return 280

    const prev = {
      visibility: contentEl.style.visibility,
      pointerEvents: contentEl.style.pointerEvents,
      position: contentEl.style.position,
      height: contentEl.style.height,
    }

    contentEl.style.visibility = "visible"
    contentEl.style.pointerEvents = "auto"
    contentEl.style.position = "static"
    contentEl.style.height = "auto"

    const contentHeight = contentEl.scrollHeight

    contentEl.style.visibility = prev.visibility
    contentEl.style.pointerEvents = prev.pointerEvents
    contentEl.style.position = prev.position
    contentEl.style.height = prev.height

    return BAR_HEIGHT + contentHeight + 16
  }

  const createTimeline = () => {
    const navEl = navRef.current
    if (!navEl) return null

    const cards = cardsRef.current.filter(Boolean)

    gsap.set(navEl, { height: BAR_HEIGHT, overflow: "hidden" })
    gsap.set(cards, { y: 32, opacity: 0 })

    const tl = gsap.timeline({ paused: true })

    tl.to(navEl, { height: calculateHeight, duration: 0.4, ease })
    tl.to(
      cards,
      { y: 0, opacity: 1, duration: 0.4, ease, stagger: 0.08 },
      "-=0.1"
    )

    return tl
  }

  useLayoutEffect(() => {
    const tl = createTimeline()
    tlRef.current = tl

    return () => {
      tl?.kill()
      tlRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- rebuild timeline when ease/items change
  }, [ease, items])

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return

      tlRef.current.kill()
      const newTl = createTimeline()
      if (!newTl) return

      if (isExpanded) newTl.progress(1)
      tlRef.current = newTl
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded, ease, items])

  const closeMenu = () => {
    if (!isExpanded) return
    const tl = tlRef.current
    if (!tl) return
    tl.eventCallback("onReverseComplete", () => setIsExpanded(false))
    tl.reverse()
  }

  const toggleMenu = () => {
    const tl = tlRef.current
    if (!tl) return
    if (!isExpanded) {
      setIsExpanded(true)
      tl.play(0)
    } else {
      closeMenu()
    }
  }

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    cardsRef.current[i] = el
  }

  const onHamburgerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") closeMenu()
  }

  return (
    <div
      className={cn(
        "card-nav-container sticky top-3 z-50 mx-auto w-[94%] max-w-5xl md:top-5",
        className
      )}
    >
      <nav
        ref={navRef}
        className={cn(
          "card-nav bg-card/80 border-border/60 relative block overflow-hidden rounded-2xl border shadow-lg backdrop-blur-xl will-change-[height]",
          isExpanded && "open"
        )}
        style={{ height: BAR_HEIGHT }}
        aria-label="Site"
      >
        <div
          className="card-nav-top absolute inset-x-0 top-0 z-[2] flex items-center justify-between gap-3 px-3 sm:px-4"
          style={{ height: BAR_HEIGHT }}
        >
          <Link
            to="/"
            className="logo-container order-1 flex shrink-0 items-center"
            onClick={closeMenu}
            aria-label="BLEUMOTION home"
          >
            {logo}
          </Link>

          {/* Inline links need ~885px before the CTA starts getting clipped,
              so they only appear at lg; below that the hamburger carries the
              nav. */}
          {primaryLinks.length > 0 && (
            <div className="order-2 hidden items-center gap-1 lg:flex">
              {primaryLinks.map((link) => {
                const active = isActivePath(pathname, link.href)
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
                      active
                        ? "bg-foreground/10 text-foreground"
                        : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>
          )}

          <div className="order-3 flex shrink-0 items-center gap-1.5 sm:gap-2">
            {trailing}

            <button
              type="button"
              onClick={toggleMenu}
              onKeyDown={onHamburgerKeyDown}
              aria-label={isExpanded ? "Close menu" : "Open menu"}
              aria-expanded={isExpanded}
              className="hamburger-menu text-foreground hover:bg-foreground/5 group flex size-9 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full transition-colors"
            >
              <span
                className={cn(
                  "hamburger-line h-[2px] w-[18px] origin-center rounded-full bg-current transition-transform duration-300",
                  isExpanded && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "hamburger-line h-[2px] w-[18px] origin-center rounded-full bg-current transition-transform duration-300",
                  isExpanded && "-translate-y-[3.5px] -rotate-45"
                )}
              />
            </button>

            <Link
              to={ctaHref}
              onClick={closeMenu}
              className="card-nav-cta-button bg-primary text-primary-foreground shadow-primary/25 hidden h-9 items-center rounded-full px-4 text-sm font-medium shadow-md transition-opacity hover:opacity-90 sm:inline-flex"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>

        <div
          className={cn(
            "card-nav-content absolute inset-x-0 bottom-0 z-[1] flex flex-col items-stretch justify-start gap-2 p-2 md:flex-row md:items-stretch md:gap-3",
            isExpanded
              ? "pointer-events-auto visible"
              : "pointer-events-none invisible"
          )}
          style={{ top: BAR_HEIGHT }}
          aria-hidden={!isExpanded}
        >
          {(items || []).slice(0, 3).map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              ref={setCardRef(idx)}
              className="nav-card bg-muted/60 border-border/60 relative flex h-auto min-h-[60px] min-w-0 flex-[1_1_auto] flex-col gap-2 rounded-xl border p-4 select-none md:min-h-0 md:flex-[1_1_0%]"
            >
              <div className="nav-card-label text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                {item.label}
              </div>
              <div className="nav-card-links mt-auto flex flex-col gap-1">
                {item.links?.map((lnk, i) => {
                  const linkClass =
                    "nav-card-link text-foreground/80 hover:text-foreground inline-flex items-center gap-1.5 text-[15px] no-underline transition-colors"
                  const icon = (
                    <ArrowUpRight
                      className="nav-card-link-icon text-brand size-4 shrink-0"
                      aria-hidden="true"
                    />
                  )

                  if (lnk.external || !isInternalHref(lnk.href)) {
                    return (
                      <a
                        key={`${lnk.label}-${i}`}
                        className={linkClass}
                        href={lnk.href}
                        aria-label={lnk.ariaLabel}
                        target={lnk.external ? "_blank" : undefined}
                        rel={lnk.external ? "noopener noreferrer" : undefined}
                        onClick={closeMenu}
                      >
                        {icon}
                        {lnk.label}
                      </a>
                    )
                  }

                  return (
                    <Link
                      key={`${lnk.label}-${i}`}
                      className={linkClass}
                      to={lnk.href}
                      aria-label={lnk.ariaLabel}
                      onClick={closeMenu}
                    >
                      {icon}
                      {lnk.label}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  )
}
