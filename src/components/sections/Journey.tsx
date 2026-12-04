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
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useLeetCodeStats } from '../../hooks/useLeetCodeStats'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { scrollToSection } from '../../lib/scroll'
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
  }
> = {
  ember: {
    iconBox: 'border-ember/25 bg-ember/[0.08]',
    iconColor: 'text-ember',
    phaseText: 'text-ember',
    topHairline: 'via-ember/55',
    nodeBorder: 'border-ember/70',
    nodeCore: 'bg-ember shadow-[0_0_10px_rgba(255,59,78,0.9)]',
    activeCard: 'border-ember/30 shadow-[0_18px_55px_-30px_rgba(255,59,78,0.45)]',
  },
  signal: {
    iconBox: 'border-signal/25 bg-signal/[0.08]',
    iconColor: 'text-signal',
    phaseText: 'text-signal',
    topHairline: 'via-signal/55',
    nodeBorder: 'border-signal/70',
    nodeCore: 'bg-signal shadow-[0_0_10px_rgba(56,189,248,0.85)]',
    activeCard: 'border-signal/30 shadow-[0_18px_55px_-30px_rgba(56,189,248,0.35)]',
  },
  accent: {
    iconBox: 'border-accent/25 bg-accent/[0.08]',
    iconColor: 'text-accent',
    phaseText: 'text-accent',
    topHairline: 'via-accent/55',
    nodeBorder: 'border-accent/70',
    nodeCore: 'bg-accent shadow-[0_0_10px_rgba(139,92,246,0.85)]',
    activeCard: 'border-accent/30 shadow-[0_18px_55px_-30px_rgba(139,92,246,0.4)]',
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
              scrub: 0.8,
            },
          },
        )
      }

      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 88%' },
          },
        )
      })
    }, sectionRef)

    return () => context.revert()
  }, [reduced])

  const handleCardPointerMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  const jumpToMilestone = (index: number) => {
    setActiveIndex(index)
    scrollToSection(`journey-phase-${index + 1}`, -120)
  }

  return (
    <section ref={sectionRef} id="journey" className="section-pad relative overflow-x-clip border-t border-line/10">
      <div className="pointer-events-none absolute right-0 top-24 h-[380px] w-[380px] rounded-full bg-signal/[0.05] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-20 left-0 h-[340px] w-[340px] rounded-full bg-ember/[0.04] blur-[130px]" />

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

        {/* Top 4-Column Journey Summary Strip */}
        <Reveal delay={60}>
          <div className="mt-10 grid grid-cols-2 gap-y-5 border-y border-line/10 py-5 sm:mt-12 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-line/10">
            <div className="group flex flex-col justify-between pr-3 sm:px-6 sm:first:pl-0">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Academic</span>
                <GraduationCap className="h-3.5 w-3.5 text-signal/80 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-2xl">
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
              <div className="mt-2 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-2xl">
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
              <div className="mt-2 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-2xl">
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
              <div className="mt-2 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-2xl">
                  {String(timeline.length).padStart(2, '0')} Active
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted">SWE Roles</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Chapter Quick-Jump Navigator */}
        <Reveal delay={100}>
          <nav
            aria-label="Journey phase navigator"
            className="mt-7 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar scroll-smooth sm:mt-9 sm:flex-wrap"
          >
            {timeline.map((milestone, index) => {
              const isActive = activeIndex === index
              return (
                <button
                  key={milestone.phase}
                  type="button"
                  onClick={() => jumpToMilestone(index)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-all duration-300 sm:text-[9px] ${
                    isActive
                      ? 'border-ember/45 bg-ember/10 text-paper shadow-[0_0_24px_-10px_rgba(255,59,78,0.8)]'
                      : 'border-line/10 bg-surface/40 text-muted hover:border-line/25 hover:text-paper'
                  }`}
                >
                  <span className={isActive ? 'text-ember' : 'text-muted/75'}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{milestone.title}</span>
                </button>
              )
            })}
          </nav>
        </Reveal>

        {/* Scroll-Synced Timeline Cards */}
        <div ref={listRef} className="relative mt-10 sm:mt-14 lg:mt-16">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line/10 sm:left-[9px]" />
          <div
            ref={lineRef}
            className="timeline-progress absolute bottom-2 left-[7px] top-2 w-px sm:left-[9px]"
          />

          <div className="space-y-6 sm:space-y-8">
            {timeline.map((milestone, index) => {
              const Icon = MILESTONE_ICONS[milestone.icon]
              const accent = ACCENT_STYLES[milestone.accent]
              const isActive = activeIndex === index
              const isCurrentChapter = milestone.status === 'Active Focus'

              return (
                <div
                  key={milestone.phase}
                  id={`journey-phase-${index + 1}`}
                  data-milestone
                  className="relative pl-8 sm:pl-14 lg:pl-16"
                >
                  {/* Timeline Node */}
                  <div className="absolute left-0 top-7 flex h-4 w-4 items-center justify-center sm:top-8 sm:h-5 sm:w-5">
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

                  {/* Interactive Spotlight Milestone Card */}
                  <div
                    onMouseMove={handleCardPointerMove}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`skill-tile group relative overflow-hidden rounded-2xl border bg-surface/45 p-5 backdrop-blur-md transition-all duration-500 hover:bg-surface/75 sm:p-7 lg:p-8 ${
                      isActive ? accent.activeCard : 'border-line/10 hover:border-line/25'
                    }`}
                  >
                    {/* Subtle Top Accent Hairline */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${accent.topHairline} to-transparent transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-30 group-hover:opacity-85'
                      }`}
                    />

                    <div className="relative grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-10">
                      {/* Left Identity Column */}
                      <div className="flex flex-col justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${accent.iconBox}`}
                          >
                            <Icon className={`h-4 w-4 ${accent.iconColor}`} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`font-mono text-[9.5px] uppercase tracking-[0.18em] ${accent.phaseText}`}
                              >
                                {milestone.phase}
                              </span>
                              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
                                · {milestone.era}
                              </span>
                            </div>

                            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-paper sm:text-[1.75rem]">
                              {milestone.title}
                            </h3>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pl-[54px] sm:pl-0">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] ${
                              isCurrentChapter
                                ? 'border-ember/35 bg-ember/10 text-ember'
                                : 'border-line/15 bg-ink/50 text-paper/80'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isCurrentChapter ? 'pulse-ember bg-ember' : 'bg-emerald-400'
                              }`}
                            />
                            {milestone.status}
                          </span>

                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/75">
                            {String(index + 1).padStart(2, '0')} / {String(timeline.length).padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      {/* Right Story, Outcome & Actions Column */}
                      <div>
                        <p className="text-sm leading-relaxed text-paper/80 sm:text-[15.5px]">
                          {milestone.description}
                        </p>

                        {/* Verified Milestone Outcome Badge */}
                        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-line/10 bg-ink/55 px-3 py-1.5 font-mono text-[10px] tracking-[0.04em] text-paper/90 sm:text-[10.5px]">
                          <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${accent.iconColor}`} />
                          <span>{milestone.outcome.replace('{leetcode}', String(leetcode.totalSolved))}</span>
                        </div>

                        {/* Tags + Interactive Navigation Action */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-4">
                          <div className="flex flex-wrap gap-2">
                            {milestone.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-line/10 bg-ink/35 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 group-hover:border-line/20 group-hover:text-paper/85 sm:text-[8.5px]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {milestone.action && (
                            <button
                              type="button"
                              onClick={() => goToSection(milestone.action!.sectionId)}
                              className="group/btn inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted transition-colors duration-200 hover:text-ember"
                            >
                              <span>{milestone.action.label}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Upgraded Interactive Bottom Strip */}
        <Reveal delay={100}>
          <div className="mt-10 flex flex-col gap-4 border-t border-line/10 pt-7 pl-8 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:pl-14 lg:pl-16">
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[9.5px]">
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
