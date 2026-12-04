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
    iconBox: string
    iconColor: string
    phaseText: string
    topHairline: string
    nodeBorder: string
    nodeCore: string
    activeCard: string
    numeralActive: string
    connectorLeft: string
    connectorRight: string
  }
> = {
  ember: {
    iconBox: 'border-ember/25 bg-ember/[0.08]',
    iconColor: 'text-ember',
    phaseText: 'text-ember',
    topHairline: 'via-ember/60',
    nodeBorder: 'border-ember/75',
    nodeCore: 'bg-ember shadow-[0_0_10px_rgba(255,59,78,0.95)]',
    activeCard: 'border-ember/35 bg-surface/70 shadow-[0_14px_40px_-24px_rgba(255,59,78,0.5)]',
    numeralActive: 'text-ember/25',
    connectorLeft: 'from-ember/45 to-transparent',
    connectorRight: 'from-transparent to-ember/45',
  },
  signal: {
    iconBox: 'border-signal/25 bg-signal/[0.08]',
    iconColor: 'text-signal',
    phaseText: 'text-signal',
    topHairline: 'via-signal/60',
    nodeBorder: 'border-signal/75',
    nodeCore: 'bg-signal shadow-[0_0_10px_rgba(56,189,248,0.9)]',
    activeCard: 'border-signal/35 bg-surface/70 shadow-[0_14px_40px_-24px_rgba(56,189,248,0.4)]',
    numeralActive: 'text-signal/25',
    connectorLeft: 'from-signal/45 to-transparent',
    connectorRight: 'from-transparent to-signal/45',
  },
  accent: {
    iconBox: 'border-accent/25 bg-accent/[0.08]',
    iconColor: 'text-accent',
    phaseText: 'text-accent',
    topHairline: 'via-accent/60',
    nodeBorder: 'border-accent/75',
    nodeCore: 'bg-accent shadow-[0_0_10px_rgba(139,92,246,0.9)]',
    activeCard: 'border-accent/35 bg-surface/70 shadow-[0_14px_40px_-24px_rgba(139,92,246,0.45)]',
    numeralActive: 'text-accent/25',
    connectorLeft: 'from-accent/45 to-transparent',
    connectorRight: 'from-transparent to-accent/45',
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

        {/* Compact Alternating Center-Spine Vertical Timeline */}
        <div ref={listRef} className="relative mx-auto mt-10 max-w-6xl sm:mt-14 lg:mt-16">
          {/* Spine Track (left on mobile/tablet, center on lg+) */}
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line/10 lg:left-1/2 lg:-translate-x-1/2" />
          <div
            ref={lineRef}
            className="timeline-progress absolute bottom-2 left-[7px] top-2 w-px lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-5 sm:space-y-6 lg:space-y-4">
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
                  {/* Desktop Opposite-Side Sculptural Watermark (Left when card is on right) */}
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
                          isActive ? accent.numeralActive : 'text-paper/[0.06] group-hover:text-paper/[0.14]'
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

                  {/* Timeline Node (Left on mobile/tablet, centered in middle column on lg+) */}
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

                  {/* Compact Milestone Card (Alternating Left/Right on lg+) */}
                  <article
                    onMouseMove={handleCardPointerMove}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`skill-tile relative overflow-hidden rounded-xl border bg-surface/45 p-4 backdrop-blur-md transition-all duration-500 hover:bg-surface/75 sm:p-5 ${
                      isRight ? 'lg:col-start-3 lg:row-start-1' : 'lg:col-start-1 lg:row-start-1'
                    } ${isActive ? accent.activeCard : 'border-line/10 hover:border-line/25'}`}
                  >
                    {/* Top Hairline */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${accent.topHairline} to-transparent transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-30 group-hover:opacity-85'
                      }`}
                    />

                    {/* Card Header Row */}
                    <div className="relative flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105 ${accent.iconBox}`}
                        >
                          <Icon className={`h-3.5 w-3.5 ${accent.iconColor}`} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em]">
                            <span className={accent.phaseText}>{milestone.phase}</span>
                            <span className="text-muted/65 lg:hidden">· {milestone.era}</span>
                          </div>
                          <h3 className="mt-0.5 font-display text-base font-semibold leading-snug tracking-tight text-paper sm:text-lg">
                            {milestone.title}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] ${
                          isCurrentChapter
                            ? 'border-ember/35 bg-ember/10 text-ember'
                            : 'border-line/12 bg-ink/55 text-paper/75'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isCurrentChapter ? 'pulse-ember bg-ember' : 'bg-emerald-400'
                          }`}
                        />
                        {isCurrentChapter ? 'Active' : phaseNumber}
                      </span>
                    </div>

                    {/* Compact Narrative */}
                    <p className="relative mt-2.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                      {milestone.description}
                    </p>

                    {/* Compact Proof Strip */}
                    <div className="relative mt-3 flex items-start gap-2 rounded-lg border border-line/10 bg-ink/55 px-2.5 py-1.5 font-mono text-[9.5px] leading-snug text-paper/90">
                      <CheckCircle2 className={`mt-0.5 h-3 w-3 shrink-0 ${accent.iconColor}`} />
                      <span>{formattedOutcome}</span>
                    </div>

                    {/* Tags & Section Action */}
                    <div className="relative mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line/10 pt-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {milestone.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-line/10 bg-ink/35 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted transition-colors group-hover:border-line/20 group-hover:text-paper/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {milestone.action && (
                        <button
                          type="button"
                          onClick={() => goToSection(milestone.action!.sectionId)}
                          className="group/btn inline-flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ember"
                        >
                          <span>{milestone.action.label}</span>
                          <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                        </button>
                      )}
                    </div>
                  </article>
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
