import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { services } from "@/data/services"
import { cn } from "@/lib/utils"

const engagement = [
  {
    step: "01",
    title: "Assess",
    body: "Clarify the decision, constraints and what “done” looks like for the institution.",
  },
  {
    step: "02",
    title: "Design",
    body: "Shape options, responsibilities and board-ready gates without a predetermined model.",
  },
  {
    step: "03",
    title: "Deliver",
    body: "Move from assessment into executable milestones, readiness and operating change.",
  },
]

export default function Services() {
  const location = useLocation()
  const reduced = useReducedMotion()
  const initialIndex = Math.max(
    0,
    services.findIndex((s) => s.id === location.hash.slice(1))
  )
  const [active, setActive] = useState(initialIndex === -1 ? 0 : initialIndex)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.slice(1)
    const index = services.findIndex((s) => s.id === id)
    if (index >= 0) {
      setActive(index)
      setPaused(true)
      document
        .getElementById("service-explorer")
        ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
    }
  }, [location.hash, reduced])

  useEffect(() => {
    if (paused || reduced) return
    const timer = window.setTimeout(() => {
      setActive((i) => (i + 1) % services.length)
    }, 7000)
    return () => window.clearTimeout(timer)
  }, [active, paused, reduced])

  const service = services[active]
  const Icon = service.icon

  return (
    <div>
      {/* Hero — one composition, short copy */}
      <section className="meadow-hero-band relative">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
          aria-hidden="true"
        >
          <img
            src="/images/hero-services.jpg"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--meadow-sky-1)]/80 via-[var(--meadow-wash2)]/70 to-[var(--background)]" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-6 px-5 pt-16 pb-28">
          <motion.p
            className="meadow-kicker"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Advisory services
          </motion.p>
          <motion.h1
            className="font-heading max-w-2xl text-4xl font-semibold tracking-tight text-[var(--meadow-ink)] sm:text-5xl lg:text-6xl"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
          >
            From assessment
            <br />
            into execution
          </motion.h1>
          <motion.p
            className="max-w-md text-lg leading-relaxed text-[var(--meadow-muted)]"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            Five practice areas for FMIs, public sponsors and institutional
            investors — independent advice, not a product pitch.
          </motion.p>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            <Link to="/contact" className="meadow-btn w-fit">
              Discuss a mandate
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Statement — landing-style “what is” breathing room */}
      <section className="mx-auto grid max-w-[1120px] gap-10 px-5 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16 lg:py-28">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Practice areas shaped around the institution&apos;s own agenda
        </h2>
        <p className="max-w-[28em] text-lg leading-snug tracking-tight text-[var(--meadow-muted)]">
          First assignments below are illustrative of how work often begins —
          not published client case studies.
        </p>
      </section>

      {/* Service explorer — use-cases pattern: one service at a time */}
      <section
        id="service-explorer"
        className="scroll-mt-28 border-t border-[var(--meadow-border)]"
      >
        <div
          className="mx-auto grid max-w-[1120px] gap-12 px-5 py-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 lg:py-24"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          <div>
            <p className="meadow-kicker">Explore</p>
            <h2 className="font-heading mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Service areas
            </h2>

            <div
              className="mt-10 border-t border-[var(--meadow-border)]"
              role="tablist"
              aria-label="Service areas"
            >
              {services.map((item, index) => {
                const selected = active === index
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`service-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={item.id}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => {
                      setActive(index)
                      setPaused(true)
                      window.history.replaceState(null, "", `#${item.id}`)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                        e.preventDefault()
                        const next = (index + 1) % services.length
                        setActive(next)
                        setPaused(true)
                      }
                      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                        e.preventDefault()
                        const prev = (index - 1 + services.length) % services.length
                        setActive(prev)
                        setPaused(true)
                      }
                    }}
                    className={cn(
                      "group relative grid w-full grid-cols-[2.25rem_1fr_auto] items-center gap-2 border-b border-[var(--meadow-border)] py-4 text-left transition-[color,padding] duration-300",
                      selected
                        ? "pl-2.5 text-[var(--meadow-ink)]"
                        : "text-[var(--meadow-muted)] hover:text-[var(--meadow-ink)]"
                    )}
                  >
                    <span className="font-mono text-[11px] tabular-nums opacity-70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-lg tracking-tight sm:text-xl">
                      {item.shortTitle}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "size-4 transition-all duration-300",
                        selected
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        "absolute bottom-0 left-0 h-[1.5px] origin-left bg-[var(--meadow-accent)] transition-transform duration-500",
                        selected ? "w-full scale-x-100" : "w-full scale-x-0"
                      )}
                      style={
                        selected && !paused && !reduced
                          ? { animation: "service-tab-progress 7s linear forwards" }
                          : undefined
                      }
                    />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <AnimatePresence mode="wait">
              <motion.article
                key={service.id}
                id={service.id}
                role="tabpanel"
                aria-labelledby={`service-tab-${service.id}`}
                initial={reduced ? false : { opacity: 0, y: 18, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
                transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                className="flex flex-col overflow-hidden rounded-[22px] border border-[var(--meadow-border)] bg-[var(--meadow-panel)] shadow-[0_18px_40px_-28px_color-mix(in_oklab,var(--meadow-deep)_35%,transparent)]"
              >
                <div className="relative z-10 flex flex-col p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-11 items-center justify-center rounded-[var(--meadow-radius-sm)] bg-[var(--meadow-wash)] text-[var(--meadow-accent)]">
                      <Icon className="size-5 stroke-1" aria-hidden="true" />
                    </div>
                    <span className="meadow-kicker pt-1">
                      {String(active + 1).padStart(2, "0")} /{" "}
                      {String(services.length).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-heading mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-[32em] text-[15px] leading-relaxed text-[var(--meadow-muted)]">
                    {service.summary}
                  </p>

                  <div className="mt-8 border-t border-[var(--meadow-border)] pt-6">
                    <p className="meadow-kicker">Where work often starts</p>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--meadow-ink)]">
                      {service.firstAssignment}
                    </p>
                  </div>

                  <div className="mt-8">
                    <p className="meadow-kicker">Typical outputs</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {service.outputs.map((output) => (
                        <li
                          key={output}
                          className="rounded-full border border-[var(--meadow-border)] px-3 py-1.5 text-xs text-[var(--meadow-muted)]"
                        >
                          {output}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link to="/contact" className="meadow-btn">
                      Talk about this service
                    </Link>
                    <details className="group text-sm text-[var(--meadow-muted)]">
                      <summary className="cursor-pointer list-none font-medium text-[var(--meadow-ink)] underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                        More context
                      </summary>
                      <div className="mt-4 max-w-md space-y-3 text-sm leading-relaxed">
                        <p>
                          <span className="font-medium text-[var(--meadow-ink)]">
                            Challenge.{" "}
                          </span>
                          {service.problem}
                        </p>
                        <p>
                          <span className="font-medium text-[var(--meadow-ink)]">
                            How we help.{" "}
                          </span>
                          {service.approach}
                        </p>
                      </div>
                    </details>
                  </div>
                </div>

                <div
                  className="pointer-events-none h-16 shrink-0 bg-gradient-to-b from-transparent via-[var(--meadow-wash2)] to-[var(--meadow-wash)]"
                  aria-hidden="true"
                />
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* How engagements move — sparse three beats */}
      <section className="border-y border-[var(--meadow-border)] bg-[color-mix(in_oklab,var(--meadow-wash)_35%,transparent)]">
        <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
          <p className="meadow-kicker">Engagement</p>
          <h2 className="font-heading mt-3 max-w-lg text-3xl font-semibold tracking-tight sm:text-4xl">
            How a mandate typically moves
          </h2>
          <ol className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {engagement.map((item, i) => (
              <li key={item.step} className="relative">
                <span className="font-heading text-4xl font-semibold tracking-tight text-[var(--meadow-accent)]/35">
                  {item.step}
                </span>
                <h3 className="font-heading mt-3 text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[18em] text-sm leading-relaxed text-[var(--meadow-muted)]">
                  {item.body}
                </p>
                {i < engagement.length - 1 ? (
                  <span
                    className="pointer-events-none absolute top-5 right-0 hidden h-px w-8 bg-[var(--meadow-border)] sm:block lg:right-[-1rem] lg:w-12"
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1120px] px-5 py-20">
        <div className="relative overflow-hidden rounded-[26px] bg-[var(--meadow-deep)] px-8 py-12 text-[var(--meadow-sky-2)] sm:px-12 sm:py-14">
          <div
            className="pointer-events-none absolute -top-1/3 -right-[12%] aspect-square w-[55%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--meadow-accent)_55%,transparent),transparent)] opacity-50"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[color-mix(in_oklab,var(--meadow-sky-2)_70%,transparent)] uppercase">
                Next step
              </p>
              <h2 className="font-heading mt-3 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
                Looking for a focused first assignment?
              </h2>
            </div>
            <Link
              to="/contact"
              className="meadow-btn shrink-0 bg-white text-[var(--meadow-deep)] hover:brightness-100"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes service-tab-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes service-tab-progress {
            from, to { transform: scaleX(1); }
          }
        }
      `}</style>
    </div>
  )
}
