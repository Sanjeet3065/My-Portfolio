import { useEffect, useRef, useState, type MouseEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  Binary,
  CheckCircle2,
  CodeXml,
  Compass,
  GraduationCap,
  Layers,
  Server,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { siteConfig } from '../../config/site'
import { projects } from '../../data/projects'
import { timeline } from '../../data/timeline'
import { useLeetCodeStats } from '../../hooks/useLeetCodeStats'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import type { Milestone, MilestoneIconKey } from '../../types'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

gsap.registerPlugin(ScrollTrigger)

const MILESTONE_ICONS: Record<MilestoneIconKey, typeof GraduationCap> = {
  education: GraduationCap,
  code: CodeXml,
  algorithms: Binary,
  fullstack: Server,
  products: Layers,
  next: Compass,
}

const ACCENT_STYLES: Record<
  Milestone['accent'],
  {
    rimDefault: string
    rimActive: string
    cornerGlow: string
    iconShell: string
    iconColor: string
    phaseText: string
    outcomeBar: string
    ctaText: string
    nodeBorder: string
    nodeCore: string
    numeralActive: string
    connectorLeft: string
    connectorRight: string
  }
> = {
  ember: {
    rimDefault: 'from-white/[0.13] via-white/[0.04] to-transparent hover:from-ember/45 hover:via-ember/15',
    rimActive: 'from-ember/55 via-ember/20 to-white/[0.04] shadow-[0_20px_50px_-28px_rgba(255,59,78,0.55)]',
    cornerGlow: 'bg-[radial-gradient(ellipse_at_0%_0%,rgba(255,59,78,0.14),transparent_62%)]',
    iconShell:
      'border-ember/30 bg-gradient-to-br from-ember/20 via-ember/[0.08] to-transparent shadow-[0_0_20px_-6px_rgba(255,59,78,0.55)]',
    iconColor: 'text-ember',
    phaseText: 'text-ember',
    outcomeBar: 'border-ember/60',
    ctaText: 'text-paper/85 hover:text-ember',
    nodeBorder: 'border-ember/75',
    nodeCore: 'bg-ember shadow-[0_0_10px_rgba(255,59,78,0.95)]',
    numeralActive: 'text-ember/25',
    connectorLeft: 'from-ember/50 to-transparent',
    connectorRight: 'from-transparent to-ember/50',
  },
  signal: {
    rimDefault: 'from-white/[0.13] via-white/[0.04] to-transparent hover:from-signal/45 hover:via-signal/15',
    rimActive: 'from-signal/55 via-signal/20 to-white/[0.04] shadow-[0_20px_50px_-28px_rgba(56,189,248,0.45)]',
    cornerGlow: 'bg-[radial-gradient(ellipse_at_0%_0%,rgba(56,189,248,0.13),transparent_62%)]',
    iconShell:
      'border-signal/30 bg-gradient-to-br from-signal/20 via-signal/[0.08] to-transparent shadow-[0_0_20px_-6px_rgba(56,189,248,0.45)]',
    iconColor: 'text-signal',
    phaseText: 'text-signal',
    outcomeBar: 'border-signal/60',
    ctaText: 'text-paper/85 hover:text-signal',
    nodeBorder: 'border-signal/75',
    nodeCore: 'bg-signal shadow-[0_0_10px_rgba(56,189,248,0.9)]',
    numeralActive: 'text-signal/25',
    connectorLeft: 'from-signal/50 to-transparent',
    connectorRight: 'from-transparent to-signal/50',
  },
  accent: {
    rimDefault: 'from-white/[0.13] via-white/[0.04] to-transparent hover:from-accent/45 hover:via-accent/15',
    rimActive: 'from-accent/55 via-accent/20 to-white/[0.04] shadow-[0_20px_50px_-28px_rgba(139,92,246,0.48)]',
    cornerGlow: 'bg-[radial-gradient(ellipse_at_0%_0%,rgba(139,92,246,0.14),transparent_62%)]',
    iconShell:
      'border-accent/30 bg-gradient-to-br from-accent/20 via-accent/[0.08] to-transparent shadow-[0_0_20px_-6px_rgba(139,92,246,0.5)]',
    iconColor: 'text-accent',
    phaseText: 'text-accent',
    outcomeBar: 'border-accent/60',
    ctaText: 'text-paper/85 hover:text-accent',
    nodeBorder: 'border-accent/75',
    nodeCore: 'bg-accent shadow-[0_0_10px_rgba(139,92,246,0.9)]',
    numeralActive: 'text-accent/25',
    connectorLeft: 'from-accent/50 to-transparent',
    connectorRight: 'from-transparent to-accent/50',
  },
}

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const reduced = useReducedMotion()
  const { goToSection } = useSectionNavigation()
  const leetcode = useLeetCodeStats()

  useEffect(() => {
    const context = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-milestone]')

      items.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        })
      })

      if (reduced) return

      if (lineRef.current && listRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 72%',
              end: 'bottom 78%',
              scrub: 0.7,
            },
          },
        )
      }

      items.forEach((item, index) => {
        const isRightOnDesktop = index % 2 === 1 && window.innerWidth >= 1024
        gsap.fromTo(
          item,
          { y: 26, x: isRightOnDesktop ? 14 : window.innerWidth >= 1024 ? -14 : 0, autoAlpha: 0 },
          {
            y: 0,
            x: 0,
            autoAlpha: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 88%' },
          },
        )
      })
    }, sectionRef)

    return () => context.revert()
  }, [reduced])

  const handleCardPointerMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section ref={sectionRef} id="journey" className="section-pad relative overflow-x-clip border-t border-line/10">
      <div className="pointer-events-none absolute right-0 top-24 h-[360px] w-[360px] rounded-full bg-signal/[0.05] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-16 left-0 h-[320px] w-[320px] rounded-full bg-ember/[0.04] blur-[130px]" />

      <div className="shell relative">
        <SectionHeading
          index="04"
          label="The Journey"
          title={
            <>
              Still being
              <br />
              <span className="text-muted">written.</span>
            </>
          }
          description="A path from first principles to full-stack products — built in phases, tested by projects, and far from finished."
        />

        {/* Compact 4-Column Summary Strip */}
        <Reveal delay={60}>
          <div className="mt-10 grid grid-cols-2 gap-y-5 border-y border-line/10 py-4 sm:mt-12 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-line/10 sm:py-5">
            <div className="group flex flex-col justify-between pr-3 sm:px-6 sm:first:pl-0">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Academic</span>
                <GraduationCap className="h-3.5 w-3.5 text-signal/80 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-xl">
                  {siteConfig.cgpa} CGPA
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-signal">{siteConfig.batch}</span>
              </div>
            </div>

            <div className="group flex flex-col justify-between pl-3 sm:px-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">DSA &amp; Podiums</span>
                <Trophy className="h-3.5 w-3.5 text-amber-400 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-xl">
                  1st Algo Arena
                </span>
                <span
                  title={`Live synced from LeetCode (${leetcode.easySolved} Easy · ${leetcode.mediumSolved} Medium · ${leetcode.hardSolved} Hard)`}
                  className="font-mono text-[9px] uppercase tracking-wider text-muted tabular-nums"
                >
                  {leetcode.totalSolved} Solved
                </span>
              </div>
            </div>

            <div className="group flex flex-col justify-between pr-3 sm:px-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Live Shipped</span>
                <Layers className="h-3.5 w-3.5 text-ember/80 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-xl">
                  {String(projects.length).padStart(2, '0')} Products
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-ember">Production</span>
              </div>
            </div>

            <div className="group flex flex-col justify-between pl-3 sm:px-6 sm:last:pr-0">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Current Phase</span>
                <Sparkles className="h-3.5 w-3.5 text-ember/80 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-xl">
                  {String(timeline.length).padStart(2, '0')} Active
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted">SWE Roles</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Alternating Center-Spine Vertical Timeline */}
        <div ref={listRef} className="relative mx-auto mt-10 max-w-6xl sm:mt-14 lg:mt-16">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line/10 lg:left-1/2 lg:-translate-x-1/2" />
          <div
            ref={lineRef}
            className="timeline-progress absolute bottom-2 left-[7px] top-2 w-px lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-5 sm:space-y-6 lg:space-y-5">
            {timeline.map((milestone, index) => {
              const Icon = MILESTONE_ICONS[milestone.icon]
              const accent = ACCENT_STYLES[milestone.accent]
              const isActive = activeIndex === index
              const isCurrentChapter = milestone.status === 'Active Focus'
              const isRight = index % 2 === 1
              const phaseNumber = String(index + 1).padStart(2, '0')
              const formattedOutcome = milestone.outcome.replace('{leetcode}', String(leetcode.totalSolved))

              return (
                <div
                  key={milestone.phase}
                  id={`journey-phase-${index + 1}`}
                  data-milestone
                  className="group relative grid items-center pl-7 sm:pl-10 lg:grid-cols-[1fr_56px_1fr] lg:pl-0"
                >
                  {/* Desktop Opposite-Side Sculptural Watermark */}
                  <div
                    className={`hidden lg:flex lg:items-center lg:gap-4 ${
                      isRight
                        ? 'lg:col-start-1 lg:row-start-1 lg:justify-end lg:pr-4'
                        : 'lg:col-start-3 lg:row-start-1 lg:justify-start lg:pl-4'
                    }`}
                  >
                    {!isRight && (
                      <span
                        aria-hidden="true"
                        className={`h-px w-8 bg-gradient-to-r transition-opacity duration-500 ${accent.connectorLeft} ${
                          isActive ? 'opacity-100' : 'opacity-25 group-hover:opacity-75'
                        }`}
                      />
                    )}

                    <div className={isRight ? 'text-right' : 'text-left'}>
                      <span
                        className={`block font-display text-4xl font-bold leading-none tracking-tighter transition-colors duration-500 ${
                          isActive ? accent.numeralActive : 'text-paper/[0.06] group-hover:text-paper/[0.15]'
                        }`}
                      >
                        {phaseNumber}
                      </span>
                      <span className={`mt-1 block font-mono text-[9px] uppercase tracking-[0.18em] ${accent.phaseText}`}>
                        {milestone.phase}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-muted/75">
                        {milestone.era}
                      </span>
                    </div>

                    {isRight && (
                      <span
                        aria-hidden="true"
                        className={`h-px w-8 bg-gradient-to-l transition-opacity duration-500 ${accent.connectorRight} ${
                          isActive ? 'opacity-100' : 'opacity-25 group-hover:opacity-75'
                        }`}
                      />
                    )}
                  </div>

                  {/* Timeline Node */}
                  <div className="absolute left-0 top-6 flex h-4 w-4 items-center justify-center lg:static lg:col-start-2 lg:row-start-1 lg:mx-auto lg:h-5 lg:w-5">
                    <span
                      className={`absolute h-5 w-5 rounded-full transition-opacity duration-500 ${
                        isActive ? 'opacity-100 bg-ember/20 blur-[6px]' : 'opacity-0'
                      }`}
                    />
                    <span
                      className={`relative h-2.5 w-2.5 rounded-full border bg-ink transition-all duration-300 ${
                        isActive ? `${accent.nodeBorder} scale-110` : 'border-line/25'
                      }`}
                    >
                      <span
                        className={`absolute inset-[2px] rounded-full transition-all duration-300 ${
                          isActive ? accent.nodeCore : 'bg-muted/40'
                        }`}
                      />
                    </span>
                  </div>

                  {/* Gradient-Rim Layered Editorial Box */}
                  <div
                    className={`rounded-2xl bg-gradient-to-br p-px transition-all duration-500 ${
                      isRight ? 'lg:col-start-3 lg:row-start-1' : 'lg:col-start-1 lg:row-start-1'
                    } ${isActive ? accent.rimActive : accent.rimDefault}`}
                  >
                    <article
                      onMouseMove={handleCardPointerMove}
                      onMouseEnter={() => setActiveIndex(index)}
                      className="skill-tile relative overflow-hidden rounded-[15px] bg-[#0b0d13]/95 p-5 backdrop-blur-xl transition-transform duration-500 sm:p-6"
                    >
                      {/* Ambient Radial Corner Sheen */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${accent.cornerGlow} ${
                          isActive ? 'opacity-100' : 'opacity-45 group-hover:opacity-100'
                        }`}
                      />

                      {/* Faint Sculptural Corner Index */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-1 -top-2 select-none font-display text-6xl font-bold leading-none tracking-tighter text-white/[0.025] transition-colors duration-500 group-hover:text-white/[0.05]"
                      >
                        {phaseNumber}
                      </span>

                      {/* Header Row */}
                      <div className="relative flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accent.iconShell}`}
                          >
                            <Icon className={`h-4 w-4 ${accent.iconColor}`} />
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em]">
                              <span className={accent.phaseText}>{milestone.phase}</span>
                              <span className="text-muted/65 lg:hidden">· {milestone.era}</span>
                            </div>
                            <h3 className="mt-0.5 font-display text-lg font-semibold leading-snug tracking-tight text-paper sm:text-[1.22rem]">
                              {milestone.title}
                            </h3>
                          </div>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 pt-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isCurrentChapter ? 'pulse-ember bg-ember' : 'bg-emerald-400/90'
                            }`}
                          />
                          <span className={isCurrentChapter ? 'text-ember' : 'text-paper/70'}>
                            {isCurrentChapter ? 'Active' : phaseNumber}
                          </span>
                        </span>
                      </div>

                      {/* Narrative Copy */}
                      <p className="relative mt-3.5 text-[13px] leading-relaxed text-paper/75 sm:text-sm">
                        {milestone.description}
                      </p>

                      {/* Box-Free Accent Callout Strip (Replaces Clunky Inner Border Box) */}
                      <div
                        className={`relative mt-4 flex items-center gap-2 border-l-2 py-0.5 pl-3 font-mono text-[10.5px] leading-snug text-paper/90 ${accent.outcomeBar}`}
                      >
                        <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${accent.iconColor}`} />
                        <span>{formattedOutcome}</span>
                      </div>

                      {/* Footer Meta & Interactive Action */}
                      <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-white/[0.08] before:via-white/[0.04] before:to-transparent">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {milestone.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.11em] text-muted/90 transition-colors duration-200 group-hover:bg-white/[0.07] group-hover:text-paper/90"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {milestone.action && (
                          <button
                            type="button"
                            onClick={() => goToSection(milestone.action!.sectionId)}
                            className={`group/btn inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors ${accent.ctaText}`}
                          >
                            <span>{milestone.action.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                          </button>
                        )}
                      </div>
                    </article>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom Interactive Status & CTA Bar */}
        <Reveal delay={100}>
          <div className="mt-10 flex flex-col gap-4 border-t border-line/10 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[9px]">
              <span className="pulse-ember h-2 w-2 rounded-full bg-ember shadow-[0_0_8px_rgba(255,59,78,0.9)]" />
              <span>Phase 06 Active · {siteConfig.availability.label}</span>
            </div>

            <div className="flex flex-wrap items-center gap-6 font-mono text-[10px] uppercase tracking-[0.16em]">
              <button
                type="button"
                onClick={() => goToSection('moments')}
                className="group inline-flex items-center gap-1.5 text-paper/80 transition-colors hover:text-ember"
              >
                <span>Winning Moments</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => goToSection('contact')}
                className="group inline-flex items-center gap-1.5 text-ember transition-colors hover:text-paper"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
