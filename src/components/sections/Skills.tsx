import { useState } from 'react'
import {
  ArrowUpRight,
  Binary,
  Code2,
  CodeXml,
  Coffee,
  Cpu,
  Database,
  ExternalLink,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Server,
  Share2,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react'
import { skillCategories } from '../../data/skills'
import { siteConfig } from '../../config/site'
import { useLeetCodeStats } from '../../hooks/useLeetCodeStats'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { ACCENT_CHROME, handleSpotlightPointerMove, type AccentTone } from '../../lib/cardChrome'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const totalTechnologies = skillCategories.reduce((sum, category) => sum + category.skills.length, 0)
const primaryCount = skillCategories.filter((category) => category.isPrimary).length

const filterTabs = [
  { id: 'all', label: 'All Stack', count: skillCategories.length },
  { id: 'pillars', label: 'Core Pillars', count: primaryCount },
  { id: 'dsa', label: 'Java & DSA' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'databases', label: 'Databases & Cloud' },
  { id: 'tools', label: 'Tools & CS' },
]

const CATEGORY_ACCENT: Record<string, AccentTone> = {
  dsa: 'ember',
  frontend: 'signal',
  backend: 'ember',
  databases: 'signal',
  tools: 'accent',
  core: 'accent',
}

function getSkillIcon(skillName: string) {
  const iconBase =
    'h-3.5 w-3.5 shrink-0 transition-all duration-200 group-hover/skill:scale-110'
  switch (skillName) {
    case 'Java 17':
      return <Coffee className={`${iconBase} text-ember`} />
    case 'Data Structures':
      return <Binary className={`${iconBase} text-signal`} />
    case 'Algorithms':
      return <GitBranch className={`${iconBase} text-accent`} />
    case 'Big-O Analysis':
      return <Sparkles className={`${iconBase} text-ember`} />
    case 'React.js':
      return <Layers className={`${iconBase} text-signal`} />
    case 'TypeScript':
      return <FileCode2 className={`${iconBase} text-signal`} />
    case 'JavaScript':
      return <Code2 className={`${iconBase} text-amber-400`} />
    case 'Tailwind CSS':
      return <Layout className={`${iconBase} text-signal`} />
    case 'Node.js':
      return <Server className={`${iconBase} text-emerald-400`} />
    case 'Express.js':
      return <Zap className={`${iconBase} text-paper/85`} />
    case 'REST APIs':
      return <ArrowUpRight className={`${iconBase} text-signal`} />
    case 'JWT Auth':
      return <ShieldCheck className={`${iconBase} text-ember`} />
    case 'MongoDB':
      return <Database className={`${iconBase} text-emerald-400`} />
    case 'Supabase':
      return <Zap className={`${iconBase} text-emerald-400`} />
    case 'PostgreSQL':
    case 'MySQL':
    case 'DBMS & SQL':
      return <Database className={`${iconBase} text-signal`} />
    case 'Git & GitHub':
      return <GitBranch className={`${iconBase} text-ember`} />
    case 'Vercel':
      return <ExternalLink className={`${iconBase} text-paper`} />
    case 'Render':
    case 'Postman':
      return <Globe className={`${iconBase} text-amber-400`} />
    case 'OOP':
      return <Cpu className={`${iconBase} text-accent`} />
    case 'Operating Systems':
      return <Cpu className={`${iconBase} text-signal`} />
    case 'Computer Networks':
      return <Share2 className={`${iconBase} text-accent`} />
    default:
      return <Code2 className={`${iconBase} text-muted`} />
  }
}

function getCategoryIcon(id: string, colorClass: string) {
  switch (id) {
    case 'dsa':
      return <Code2 className={`h-4 w-4 ${colorClass}`} />
    case 'frontend':
      return <Layout className={`h-4 w-4 ${colorClass}`} />
    case 'backend':
      return <Server className={`h-4 w-4 ${colorClass}`} />
    case 'databases':
      return <Database className={`h-4 w-4 ${colorClass}`} />
    case 'tools':
      return <Wrench className={`h-4 w-4 ${colorClass}`} />
    case 'core':
      return <Cpu className={`h-4 w-4 ${colorClass}`} />
    default:
      return <Code2 className={`h-4 w-4 ${colorClass}`} />
  }
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')
  const { goToSection } = useSectionNavigation()
  const leetcode = useLeetCodeStats()

  const displayedCategories = skillCategories.filter((category) => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'pillars') return category.isPrimary
    if (activeFilter === 'dsa') return category.id === 'dsa'
    if (activeFilter === 'frontend') return category.id === 'frontend'
    if (activeFilter === 'backend') return category.id === 'backend'
    if (activeFilter === 'databases') return category.id === 'databases'
    if (activeFilter === 'tools') return category.id === 'tools' || category.id === 'core'
    return true
  })

  const isSingleCategory = displayedCategories.length === 1

  const summaryItems = [
    {
      label: 'Technologies',
      value: `${totalTechnologies}`,
      sub: 'Core Tools',
      tone: 'signal' as AccentTone,
      icon: CodeXml,
    },
    {
      label: 'Core Pillars',
      value: `${primaryCount}`,
      sub: 'Primary Focus',
      tone: 'ember' as AccentTone,
      icon: Sparkles,
    },
    {
      label: 'Problem Solving',
      value: 'Java & DSA',
      sub: `${leetcode.totalSolved} Solved`,
      tone: 'accent' as AccentTone,
      icon: Zap,
      title: `Live synced from LeetCode (${leetcode.easySolved} Easy · ${leetcode.mediumSolved} Medium · ${leetcode.hardSolved} Hard)`,
    },
    {
      label: 'Architecture',
      value: 'MERN Stack',
      sub: 'Full-Stack',
      tone: 'signal' as AccentTone,
      icon: Layers,
    },
  ]

  return (
    <section id="skills" className="section-pad relative overflow-x-clip border-t border-line/10">
      <div className="pointer-events-none absolute left-0 top-28 h-[340px] w-[340px] rounded-full bg-ember/[0.04] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-16 right-0 h-[360px] w-[360px] rounded-full bg-signal/[0.04] blur-[130px]" />

      <div className="shell relative">
        <SectionHeading
          index="02"
          label="Technical Stack"
          title={
            <>
              A stack,
              <br />
              <span className="text-muted">not a sticker sheet.</span>
            </>
          }
          description="Tools I reach for to take an idea from an empty file to a working product — focused on depth over noise."
        />

        {/* 4-Card Gradient-Rim Summary Strip */}
        <Reveal delay={60}>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
            {summaryItems.map((item) => {
              const chrome = ACCENT_CHROME[item.tone]
              const ItemIcon = item.icon
              return (
                <div
                  key={item.label}
                  className={`rounded-xl bg-gradient-to-br p-px transition-all duration-300 ${chrome.rimDefault}`}
                >
                  <div
                    onMouseMove={handleSpotlightPointerMove}
                    title={item.title}
                    className="skill-tile group relative flex h-full flex-col justify-between overflow-hidden rounded-[11px] bg-[#0b0d13]/95 p-4 backdrop-blur-xl sm:px-5 sm:py-4"
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-300 group-hover:opacity-100 ${chrome.cornerGlow}`}
                    />
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                        {item.label}
                      </span>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:scale-105 ${chrome.iconShell}`}
                      >
                        <ItemIcon className={`h-3.5 w-3.5 ${chrome.iconColor}`} />
                      </span>
                    </div>
                    <div className="relative mt-2.5 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-xl">
                        {item.value}
                      </span>
                      <span className={`font-mono text-[9px] uppercase tracking-wider tabular-nums ${chrome.labelText}`}>
                        {item.sub}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>

        {/* Glassmorphic Filter Pill Bar */}
        <Reveal delay={100}>
          <div className="mt-7 sm:mt-9">
            <div
              role="tablist"
              aria-label="Technical stack categories"
              className="inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-xl border border-white/[0.07] bg-[#0b0d13]/85 p-1.5 font-mono text-[11px] backdrop-blur-md no-scrollbar scroll-smooth"
            >
              {filterTabs.map((tab) => {
                const active = activeFilter === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 transition-all duration-300 ${
                      active
                        ? 'border border-ember/40 bg-ember/15 font-medium text-paper shadow-[0_0_20px_-6px_rgba(255,59,78,0.65)]'
                        : 'border border-transparent text-muted hover:bg-white/[0.04] hover:text-paper'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span>{tab.label}</span>
                      {tab.count !== undefined && (
                        <span className={`text-[10px] ${active ? 'text-ember' : 'text-muted/60'}`}>
                          {tab.count}
                        </span>
                      )}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Upgraded Category Cards */}
        {isSingleCategory ? (
          displayedCategories.map((category) => {
            const tone = CATEGORY_ACCENT[category.id] ?? 'signal'
            const chrome = ACCENT_CHROME[tone]
            return (
              <Reveal key={category.id} delay={40}>
                <div className={`mt-7 rounded-2xl bg-gradient-to-br p-px sm:mt-8 ${chrome.rimActive}`}>
                  <div
                    onMouseMove={handleSpotlightPointerMove}
                    className="skill-tile relative overflow-hidden rounded-[15px] bg-[#0b0d13]/95 p-6 backdrop-blur-xl sm:p-8"
                  >
                    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${chrome.cornerGlow}`} />
                    <div className="relative grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr] lg:items-center lg:gap-12">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${chrome.iconShell}`}>
                            {getCategoryIcon(category.id, chrome.iconColor)}
                          </span>
                          <div>
                            <span className={`block font-mono text-[9px] uppercase tracking-[0.16em] ${chrome.labelText}`}>
                              Focused Stack
                            </span>
                            <h3 className="font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                              {category.label}
                            </h3>
                          </div>
                        </div>
                        {category.blurb && (
                          <p className="mt-3.5 text-xs leading-relaxed text-paper/75 sm:text-sm">
                            {category.blurb}
                          </p>
                        )}
                        {category.isPrimary && (
                          <div className="mt-4 inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ember">
                            <span className="pulse-ember h-1.5 w-1.5 rounded-full bg-ember" />
                            <span>Core Pillar</span>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {category.skills.map((skill) => (
                          <div
                            key={skill}
                            className={`group/skill flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3.5 transition-all duration-200 hover:border-ember/35 hover:bg-white/[0.06] border-l-2 ${chrome.leftBar}`}
                          >
                            {getSkillIcon(skill)}
                            <span className="font-mono text-xs text-paper/90 transition-colors group-hover/skill:text-paper sm:text-sm">
                              {skill}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })
        ) : (
          <div
            className={`mt-7 grid gap-4 sm:mt-8 sm:gap-5 ${
              displayedCategories.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {displayedCategories.map((category, index) => {
              const tone = CATEGORY_ACCENT[category.id] ?? 'signal'
              const chrome = ACCENT_CHROME[tone]
              const cardIndex = String(index + 1).padStart(2, '0')

              return (
                <Reveal key={category.id} delay={index * 45} className="h-full [&>div]:h-full">
                  <div className={`h-full rounded-2xl bg-gradient-to-br p-px transition-all duration-500 ${chrome.rimDefault}`}>
                    <article
                      onMouseMove={handleSpotlightPointerMove}
                      className="skill-tile group relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0b0d13]/95 p-5 backdrop-blur-xl sm:p-6"
                    >
                      {/* Ambient Corner Sheen */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-500 group-hover:opacity-100 ${chrome.cornerGlow}`}
                      />

                      {/* Faint Sculptural Corner Number */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-1 -top-2 select-none font-display text-6xl font-bold leading-none tracking-tighter text-white/[0.025] transition-colors duration-500 group-hover:text-white/[0.05]"
                      >
                        {cardIndex}
                      </span>

                      <div>
                        {/* Header Row */}
                        <div className="relative flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${chrome.iconShell}`}
                            >
                              {getCategoryIcon(category.id, chrome.iconColor)}
                            </span>
                            <div className="min-w-0">
                              <span className={`block font-mono text-[8.5px] uppercase tracking-[0.16em] ${chrome.labelText}`}>
                                Stack {cardIndex}
                              </span>
                              <h3 className="mt-0.5 font-display text-base font-semibold tracking-tight text-paper sm:text-lg">
                                {category.label}
                              </h3>
                            </div>
                          </div>

                          {category.isPrimary && (
                            <span className="inline-flex shrink-0 items-center gap-1.5 pt-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-ember">
                              <span className="pulse-ember h-1.5 w-1.5 rounded-full bg-ember" />
                              <span>Core</span>
                            </span>
                          )}
                        </div>

                        {category.blurb && (
                          <p className="relative mt-3 text-xs leading-relaxed text-paper/70 sm:text-[13px]">
                            {category.blurb}
                          </p>
                        )}
                      </div>

                      {/* Interactive Frosted 2x2 Skill Tiles */}
                      <div className="relative mt-4 pt-3.5 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-white/[0.08] before:via-white/[0.04] before:to-transparent">
                        <div className="grid grid-cols-2 gap-2">
                          {category.skills.map((skill) => (
                            <div
                              key={skill}
                              className="group/skill flex items-center gap-2 rounded-lg border border-white/[0.05] bg-white/[0.03] px-2.5 py-2 font-mono text-[11px] text-paper/85 transition-all duration-200 hover:border-white/[0.16] hover:bg-white/[0.07] hover:text-paper cursor-default sm:text-[11.5px]"
                            >
                              {getSkillIcon(skill)}
                              <span className="truncate tracking-tight">{skill}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </article>
                  </div>
                </Reveal>
              )
            })}
          </div>
        )}

        {/* Bottom CTA Action Strip */}
        <Reveal delay={120}>
          <div className="mt-10 flex flex-col gap-5 border-t border-line/10 pt-7 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted sm:text-sm">
              See this stack in production across live deployments and problem-solving profiles.
            </p>

            <div className="flex flex-wrap items-center gap-6 shrink-0 font-mono text-xs uppercase tracking-wider">
              <button
                type="button"
                onClick={() => goToSection('projects')}
                className="group inline-flex items-center gap-1.5 text-ember transition-colors hover:text-paper"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <a
                href={siteConfig.leetcode}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-1.5 text-paper/85 transition-colors hover:text-ember"
              >
                <span>LeetCode Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
