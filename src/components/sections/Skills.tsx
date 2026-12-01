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
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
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

function getSkillIcon(skillName: string) {
  const iconBase =
    'h-3.5 w-3.5 shrink-0 transition-all duration-200 group-hover/skill:text-ember group-hover/skill:drop-shadow-[0_0_8px_rgba(255,59,78,0.5)]'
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
      return <Zap className={`${iconBase} text-paper/80`} />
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

function getCategoryIcon(id: string) {
  switch (id) {
    case 'dsa':
      return <Code2 className="h-4 w-4 text-ember" />
    case 'frontend':
      return <Layout className="h-4 w-4 text-signal" />
    case 'backend':
      return <Server className="h-4 w-4 text-ember" />
    case 'databases':
      return <Database className="h-4 w-4 text-signal" />
    case 'tools':
      return <Wrench className="h-4 w-4 text-amber-400" />
    case 'core':
      return <Cpu className="h-4 w-4 text-accent" />
    default:
      return <Code2 className="h-4 w-4 text-muted" />
  }
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')
  const { goToSection } = useSectionNavigation()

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

  return (
    <section id="skills" className="section-pad relative border-t border-line/10">
      <div className="shell">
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

        {/* Box-Free 4-Column Top Summary Strip */}
        <Reveal delay={60}>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-5 border-y border-line/10 py-5 sm:mt-12 sm:grid-cols-4 sm:gap-x-0 sm:gap-y-0 sm:divide-x sm:divide-line/10">
            <div className="group flex flex-col justify-between sm:px-4 md:px-6 sm:first:pl-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:tracking-[0.16em]">Technologies</span>
                <CodeXml className="h-3.5 w-3.5 shrink-0 text-signal/80 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-xl lg:text-2xl">
                  {totalTechnologies}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-ember">Core Tools</span>
              </div>
            </div>

            <div className="group flex flex-col justify-between sm:px-4 md:px-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:tracking-[0.16em]">Core Pillars</span>
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-ember/80 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-display text-lg font-bold tracking-tight text-paper sm:text-xl lg:text-2xl">
                  {primaryCount}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-ember">Primary Focus</span>
              </div>
            </div>

            <div className="group flex flex-col justify-between sm:px-4 md:px-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:tracking-[0.16em]">Problem Solving</span>
                <Zap className="h-3.5 w-3.5 shrink-0 text-amber-400 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-display text-base font-bold tracking-tight text-paper sm:text-lg lg:text-xl">Java &amp; DSA</span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted">{siteConfig.leetcodeCount}</span>
              </div>
            </div>

            <div className="group flex flex-col justify-between sm:px-4 md:px-6 sm:last:pr-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:tracking-[0.16em]">Architecture</span>
                <Layers className="h-3.5 w-3.5 shrink-0 text-signal/80 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-display text-base font-bold tracking-tight text-paper sm:text-lg lg:text-xl">MERN Stack</span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-muted">Full-Stack</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Box-Free Underline Filter Navigation */}
        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Technical stack categories"
            className="mt-8 sm:mt-10 flex items-center gap-5 sm:gap-7 overflow-x-auto border-b border-line/10 pb-3 font-mono text-xs no-scrollbar scroll-smooth"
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
                  className={`relative pb-2.5 transition-colors duration-200 whitespace-nowrap ${
                    active ? 'text-ember font-medium' : 'text-muted hover:text-paper'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span className={`text-[10px] ${active ? 'text-ember/90' : 'text-muted/60'}`}>
                        ({tab.count})
                      </span>
                    )}
                  </span>
                  {active && (
                    <span className="absolute inset-x-0 -bottom-3 h-0.5 bg-ember shadow-[0_0_10px_rgba(255,59,78,0.8)]" />
                  )}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Box-Free Categorized Skills Layout */}
        {isSingleCategory ? (
          displayedCategories.map((category) => (
            <Reveal key={category.id} delay={40}>
              <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start lg:gap-12">
                <div>
                  <span
                    aria-hidden="true"
                    className={`mb-3.5 block h-[1.5px] w-7 ${
                      category.isPrimary ? 'bg-ember/80' : 'bg-signal/60'
                    }`}
                  />
                  <div className="flex items-center gap-2.5">
                    {getCategoryIcon(category.id)}
                    <h3 className="font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                      {category.label}
                    </h3>
                  </div>
                  {category.blurb && (
                    <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                      {category.blurb}
                    </p>
                  )}
                  {category.isPrimary && (
                    <div className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ember">
                      <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse" />
                      <span>Core Pillar</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="group/skill flex items-center gap-3 border-l-2 border-line/15 pl-4 py-1.5 transition-colors hover:border-ember"
                    >
                      {getSkillIcon(skill)}
                      <span className="font-mono text-xs text-paper/90 transition-colors group-hover/skill:text-ember sm:text-sm">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))
        ) : (
          <div
            className={`mt-10 sm:mt-12 grid gap-x-10 gap-y-12 sm:gap-y-14 lg:gap-x-12 ${
              displayedCategories.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {displayedCategories.map((category, index) => (
              <Reveal key={category.id} delay={index * 45} className="h-full [&>div]:h-full">
                <div className="group flex h-full flex-col">
                  {/* Subtle Accent Dash - Eliminates double full-width line under filter tabs */}
                  <span
                    aria-hidden="true"
                    className={`mb-3.5 block h-[1.5px] w-7 transition-all duration-300 group-hover:w-12 ${
                      category.isPrimary ? 'bg-ember/75' : 'bg-line/30 group-hover:bg-signal/70'
                    }`}
                  />

                  {/* Box-Free Category Header */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {getCategoryIcon(category.id)}
                      <h3 className="font-display text-base font-semibold tracking-tight text-paper sm:text-lg">
                        {category.label}
                      </h3>
                    </div>

                    {category.isPrimary && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ember">
                        <span className="h-1 w-1 rounded-full bg-ember" />
                        <span>Core</span>
                      </span>
                    )}
                  </div>

                  {category.blurb && (
                    <p className="mt-2 text-xs leading-relaxed text-muted sm:min-h-[2.25rem]">
                      {category.blurb}
                    </p>
                  )}

                  {/* Balanced 2x2 Box-Free Skill Micro-Grid */}
                  <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 border-t border-line/10 pt-4 min-[380px]:grid-cols-2 sm:mt-5 sm:gap-y-3">
                    {category.skills.map((skill) => (
                      <div
                        key={skill}
                        className="group/skill inline-flex items-center gap-2 font-mono text-[11.5px] text-paper/85 transition-colors duration-200 hover:text-ember cursor-default sm:text-xs"
                      >
                        <span className="shrink-0">{getSkillIcon(skill)}</span>
                        <span className="truncate tracking-tight transition-colors duration-200 group-hover/skill:text-ember">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {/* Bottom CTA Action Strip - Box-Free directly on dark background */}
        <Reveal delay={120}>
          <div className="mt-12 border-t border-line/10 pt-7 sm:mt-14 sm:pt-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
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
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-paper/85 transition-colors hover:text-ember"
                >
                  <span>LeetCode Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
