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
    activeCard: string
    activeStep: string
    dotColor: string
  }
> = {
  ember: {
    iconBox: 'border-ember/25 bg-ember/[0.08]',
    iconColor: 'text-ember',
    phaseText: 'text-ember',
    topHairline: 'via-ember/60',
    activeCard: 'border-ember/40 bg-surface/75 shadow-[0_14px_40px_-24px_rgba(255,59,78,0.55)]',
    activeStep: 'border-ember/60 bg-ember/15 text-paper shadow-[0_0_20px_-6px_rgba(255,59,78,0.75)]',
    dotColor: 'bg-ember',
  },
  signal: {
    iconBox: 'border-signal/25 bg-signal/[0.08]',
    iconColor: 'text-signal',
    phaseText: 'text-signal',
    topHairline: 'via-signal/60',
    activeCard: 'border-signal/40 bg-surface/75 shadow-[0_14px_40px_-24px_rgba(56,189,248,0.45)]',
    activeStep: 'border-signal/60 bg-signal/15 text-paper shadow-[0_0_20px_-6px_rgba(56,189,248,0.65)]',
    dotColor: 'bg-signal',
  },
  accent: {
    iconBox: 'border-accent/25 bg-accent/[0.08]',
    iconColor: 'text-accent',
    phaseText: 'text-accent',
    topHairline: 'via-accent/60',
    activeCard: 'border-accent/40 bg-surface/75 shadow-[0_14px_40px_-24px_rgba(139,92,246,0.45)]',
    activeStep: 'border-accent/60 bg-accent/15 text-paper shadow-[0_0_20px_-6px_rgba(139,92,246,0.65)]',
    dotColor: 'bg-accent',
  },
}

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(timeline.length - 1)
  const reduced = useReducedMotion()
  const { goToSection } = useSectionNavigation()
  const leetcode = useLeetCodeStats()

  useEffect(() => {
    if (reduced) return

    const context = gsap.context(() => {
      if (railRef.current && gridRef.current) {
        gsap.fromTo(
          railRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 85%',
            },
          },
        )
      }

      const cards = gsap.utils.toArray<HTMLElement>('[data-milestone]')
      if (cards.length > 0 && gridRef.current) {
        gsap.fromTo(
          cards,
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 84%',
            },
          },
        )
      }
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

        {/* Horizontal Interactive Progression Rail */}
        <Reveal delay={90}>
          <div className="relative mt-8 hidden sm:block">
            <div className="pointer-events-none absolute left-4 right-4 top-1/2 h-px -translate-y-1/2 bg-line/10" />
            <div
              ref={railRef}
              className="pointer-events-none absolute left-4 right-4 top-1/2 h-px -translate-y-1/2 origin-left bg-gradient-to-r from-signal/60 via-accent/60 to-ember"
            />
            <div className="relative grid grid-cols-6 gap-2">
              {timeline.map((milestone, index) => {
                const isSelected = activeIndex === index
                const accent = ACCENT_STYLES[milestone.accent]
                return (
                  <button
                    key={milestone.phase}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`group/step flex items-center justify-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] backdrop-blur-md transition-all duration-300 ${
                      isSelected
                        ? accent.activeStep
                        : 'border-line/10 bg-ink/85 text-muted hover:border-line/25 hover:text-paper'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 ${
                        isSelected ? `${accent.dotColor} scale-110` : 'bg-line/30 group-hover/step:bg-paper/60'
                      }`}
                    />
                    <span className="truncate">
                      {String(index + 1).padStart(2, '0')} · {milestone.era.split(' · ')[0]}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Compact 3x2 Interactive Spotlight Card Grid */}
        <div
          ref={gridRef}
          className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:mt-8 sm:gap-5"
        >
          {timeline.map((milestone, index) => {
            const Icon = MILESTONE_ICONS[milestone.icon]
            const accent = ACCENT_STYLES[milestone.accent]
            const isSelected = activeIndex === index
            const isCurrentChapter = milestone.status === 'Active Focus'

            return (
              <article
                key={milestone.phase}
                data-milestone
                onMouseMove={handleCardPointerMove}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`skill-tile group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border bg-surface/45 p-5 backdrop-blur-md transition-all duration-500 hover:bg-surface/75 sm:p-6 ${
                  isSelected ? accent.activeCard : 'border-line/10 hover:border-line/25'
                }`}
              >
                {/* Top Accent Hairline */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${accent.topHairline} to-transparent transition-opacity duration-500 ${
                    isSelected ? 'opacity-100' : 'opacity-30 group-hover:opacity-85'
                  }`}
                />

                <div>
                  {/* Compact Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105 ${accent.iconBox}`}
                      >
                        <Icon className={`h-3.5 w-3.5 ${accent.iconColor}`} />
                      </div>
                      <div>
                        <span className={`block font-mono text-[9px] uppercase tracking-[0.16em] ${accent.phaseText}`}>
                          {milestone.phase}
                        </span>
                        <span className="block font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted/75">
                          {milestone.era}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] ${
                        isCurrentChapter
                          ? 'border-ember/35 bg-ember/10 text-ember'
                          : 'border-line/12 bg-ink/50 text-paper/75'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCurrentChapter ? 'pulse-ember bg-ember' : 'bg-emerald-400'
                        }`}
                      />
                      {isCurrentChapter
                        ? 'Active'
                        : `${String(index + 1).padStart(2, '0')}/${String(timeline.length).padStart(2, '0')}`}
                    </span>
                  </div>

                  {/* Compact Title & Story */}
                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug tracking-tight text-paper sm:text-xl">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {milestone.description}
                  </p>
                </div>

                {/* Compact Outcome + Footer Row */}
                <div className="mt-4 space-y-3">
                  <div className="flex items-start gap-2 rounded-lg border border-line/10 bg-ink/55 px-2.5 py-1.5 font-mono text-[9.5px] leading-snug text-paper/90">
                    <CheckCircle2 className={`mt-0.5 h-3 w-3 shrink-0 ${accent.iconColor}`} />
                    <span>{milestone.outcome.replace('{leetcode}', String(leetcode.totalSolved))}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/10 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {milestone.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line/10 bg-ink/35 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-muted transition-colors group-hover:border-line/20 group-hover:text-paper/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {milestone.action && (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation()
                          goToSection(milestone.action!.sectionId)
                        }}
                        className="group/btn inline-flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ember"
                      >
                        <span>{milestone.action.label}</span>
                        <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Bottom Interactive Status & CTA Bar */}
        <Reveal delay={100}>
          <div className="mt-8 flex flex-col gap-4 border-t border-line/10 pt-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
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
