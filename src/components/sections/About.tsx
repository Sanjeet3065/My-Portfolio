import { useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Braces,
  Code2,
  CodeXml,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Plus,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { siteConfig } from '../../config/site'
import { useLeetCodeStats } from '../../hooks/useLeetCodeStats'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { handleSpotlightPointerMove } from '../../lib/cardChrome'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  const { goToSection } = useSectionNavigation()
  const leetcode = useLeetCodeStats()
  const [activeTab, setActiveTab] = useState<'bio' | 'tech' | 'education'>('bio')

  return (
    <section
      id="about"
      className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-32 lg:pt-20"
    >
      <div className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full bg-accent/[0.05] blur-[140px]" />
      <div className="pointer-events-none absolute right-0 bottom-1/4 h-[350px] w-[350px] rounded-full bg-ember/[0.04] blur-[140px]" />

      <div className="shell relative">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              Curiosity,
              <br />
              <span className="text-muted">compiled into craft.</span>
            </>
          }
          description="An engineering student's perspective on building software that is useful, legible and quietly considered."
        />

        <div className="mt-12 grid gap-6 sm:mt-16 sm:gap-8 lg:mt-20 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-stretch lg:gap-7 xl:gap-8">
          {/* Left Column: Portrait Card Matched Height & Rounded Chrome */}
          <Reveal clip className="h-full [&>div]:h-full min-w-0 w-full">
            <div className="group relative mx-auto flex h-full w-full max-w-md flex-col lg:mx-0 lg:max-w-none">
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-ember/[0.06] blur-3xl" />
              <div className="portrait-halo pointer-events-none absolute -inset-12" aria-hidden="true" />
              <div className="relative flex flex-1 flex-col">
                <div className="portrait-rim pointer-events-none absolute inset-0 rounded-2xl" aria-hidden="true">
                  <div className="portrait-rim-clip rounded-2xl">
                    <div className="portrait-rim-beam" />
                  </div>
                </div>
                <div className="portrait-frame relative flex-1 aspect-[4/5] lg:aspect-auto lg:min-h-[540px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0b0d13]/95 shadow-[0_24px_70px_-38px_rgba(0,0,0,0.9)]">
                {siteConfig.profileImage ? (
                  <>
                    <div className="portrait-media absolute inset-0">
                      <div className="absolute inset-0 bg-[#0b0b0e]" />
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.075)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.075)_1px,transparent_1px)] bg-[length:60px_60px] [mask-image:radial-gradient(ellipse_at_50%_44%,#000_52%,rgba(0,0,0,0.35)_100%)]" />

                      <div className="absolute left-1/2 top-[44%] aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,59,78,0.22),rgba(139,92,246,0.2)_58%,transparent_76%)] blur-3xl" />
                      <div className="absolute left-1/2 top-[44%] aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_26%,#ff6b78_0%,#f2394f_38%,#a63a86_72%,#6d28d9_100%)] shadow-[0_46px_110px_-34px_rgba(255,59,78,0.55),0_18px_92px_-30px_rgba(139,92,246,0.6)]" />
                      <div className="absolute left-1/2 top-[44%] aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_112%,rgba(40,10,64,0.5),transparent_52%)]" />

                      <div className="pointer-events-none absolute left-1/2 top-[44%] aspect-square w-[73%] -translate-x-1/2 -translate-y-1/2">
                        <div className="portrait-arc-b absolute inset-0">
                          <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
                            <defs>
                              <linearGradient id="portraitArcEmber" x1="1" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="rgba(255,59,78,0)" />
                                <stop offset="100%" stopColor="rgba(196,132,252,0.95)" />
                              </linearGradient>
                            </defs>
                            <g transform="rotate(146 50 50)">
                              <circle cx="50" cy="50" r="47" fill="none" stroke="url(#portraitArcEmber)" strokeWidth="0.8" strokeLinecap="round" strokeDasharray="52 243" />
                              <circle cx="97" cy="50" r="1.1" fill="#c484fc" />
                            </g>
                          </svg>
                        </div>
                      </div>

                      <span className="absolute right-[16%] top-[24%] h-1 w-1 rounded-full bg-ember/80" />
                      <span className="absolute left-[13%] top-[63%] h-1 w-1 rounded-full bg-signal/70" />
                      <span className="absolute left-1/2 top-[6.5%] -translate-x-1/2 font-mono text-[10px] leading-none text-white/35">+</span>

                      <div className="absolute left-1/2 top-[68%] h-[30%] w-[76%] -translate-x-1/2 rounded-[50%] bg-[linear-gradient(100deg,rgba(255,59,78,0.26),rgba(139,92,246,0.26))] blur-3xl" />

                      <img
                        src={siteConfig.profileImage}
                        alt={`Portrait of ${siteConfig.name}`}
                        loading="eager"
                        decoding="async"
                        className="absolute bottom-0 left-1/2 h-[87%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_18px_44px_rgba(0,0,0,0.6)]"
                      />

                      <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#08090d] via-[#08090d]/40 to-transparent" />
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,transparent_58%,rgba(8,9,13,0.5)_100%)]" />

                      <div className="pointer-events-none absolute left-1/2 top-[44%] aspect-square w-[98%] -translate-x-1/2 -translate-y-1/2">
                        <div className="portrait-arc-a absolute inset-0">
                          <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
                            <defs>
                              <linearGradient id="portraitArcCyan" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="rgba(56,189,248,0)" />
                                <stop offset="55%" stopColor="rgba(56,189,248,0.7)" />
                                <stop offset="100%" stopColor="rgba(147,217,255,1)" />
                              </linearGradient>
                            </defs>
                            <g transform="rotate(-42 50 50)">
                              <circle cx="50" cy="50" r="47" fill="none" stroke="url(#portraitArcCyan)" strokeWidth="0.7" strokeLinecap="round" strokeDasharray="74 221" />
                              <circle cx="97" cy="50" r="1.3" fill="#93d9ff" />
                              <circle cx="41.2" cy="95.7" r="1.3" fill="#38BDF8" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="portrait-pill pointer-events-none absolute left-3 top-[13%] z-10 rounded-full bg-[linear-gradient(115deg,rgba(255,59,78,0.9),rgba(56,189,248,0.8))] p-px shadow-[0_14px_34px_-14px_rgba(0,0,0,0.95)] sm:left-3.5 sm:top-[13.5%]">
                      <div className="flex items-center gap-1.5 rounded-full bg-[#0b0b0e]/95 py-1 pl-1 pr-2.5 backdrop-blur-md sm:gap-2 sm:py-1 sm:pl-1 sm:pr-3">
                        <span className="grid h-5 w-5 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-ember sm:h-5 sm:w-5">
                          <Braces className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-paper sm:text-[8.5px] sm:tracking-[0.14em]">
                          Java <span className="text-white/35">·</span> DSA
                        </span>
                      </div>
                    </div>

                    <div className="portrait-pill portrait-pill-b pointer-events-none absolute right-3 bottom-[17%] z-10 rounded-full bg-[linear-gradient(115deg,rgba(56,189,248,0.8),rgba(255,59,78,0.9))] p-px shadow-[0_14px_34px_-14px_rgba(0,0,0,0.95)] sm:right-3.5 sm:bottom-[18%]">
                      <div className="flex items-center gap-1.5 rounded-full bg-[#0b0b0e]/95 py-1 pl-1 pr-2.5 backdrop-blur-md sm:gap-2 sm:py-1 sm:pl-1 sm:pr-3">
                        <span className="grid h-5 w-5 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-signal sm:h-5 sm:w-5">
                          <CodeXml className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-paper sm:text-[8.5px] sm:tracking-[0.14em]">
                          Full Stack
                        </span>
                      </div>
                    </div>

                    <div className="pointer-events-none absolute inset-x-5 top-5 z-10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.15em] text-white/45 sm:inset-x-6 sm:top-6 sm:tracking-[0.17em]">
                      <span>Portrait / 01</span>
                      <span className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-ember shadow-[0_0_8px_rgba(255,59,78,0.9)]" />
                        {siteConfig.academicYear}
                      </span>
                    </div>

                    <div className="pointer-events-none absolute inset-x-5 bottom-4 z-10 sm:inset-x-6 sm:bottom-5">
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <p className="font-display text-lg font-semibold tracking-tight text-paper">{siteConfig.name}</p>
                          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">{siteConfig.specializations[0]}</p>
                        </div>
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 bg-ink/50 text-white/75 backdrop-blur-md">
                          <Plus className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-4 border-t border-white/[0.1] pt-2.5 font-mono text-[9px] uppercase tracking-[0.15em] text-white/50">
                        <span>SRMU · {siteConfig.batch}</span>
                        <span>B.Tech CSE</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="portrait-media absolute inset-0">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_22%,rgba(139,92,246,0.2),transparent_55%),radial-gradient(circle_at_72%_78%,rgba(255,59,78,0.18),transparent_52%)]" />
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[length:56px_56px]" />
                      <div className="absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2">
                        <div className="absolute inset-0 animate-[spin_45s_linear_infinite] rounded-full border border-dashed border-line/15" />
                        <div className="absolute inset-[12%] rounded-full border border-line/10" />
                        <div className="absolute inset-[26%] rounded-full border border-ember/20 shadow-[inset_0_0_40px_rgba(255,59,78,0.08)]" />
                        <div className="absolute inset-[38%] grid place-items-center rounded-full border border-line/15 bg-ink/60 backdrop-blur-sm">
                          <span className="display text-4xl font-semibold">{siteConfig.monogram}</span>
                        </div>
                        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember shadow-[0_0_16px_rgba(255,59,78,1)]" />
                      </div>
                    </div>
                    <div className="pointer-events-none absolute inset-x-6 top-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.18em]">
                      <span>Portrait / 01</span>
                      <span className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-ember" />
                        {siteConfig.academicYear}
                      </span>
                    </div>
                    <div className="pointer-events-none absolute inset-x-6 bottom-5">
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="font-display text-lg tracking-tight">{siteConfig.name}</p>
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.18em]">{siteConfig.role}</p>
                        </div>
                        <Plus className="h-4 w-4 text-muted" />
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-2.5 font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                        <span>SRMU · {siteConfig.batch}</span>
                        <span>B.Tech CSE</span>
                      </div>
                    </div>
                  </>
                )}
                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/[0.03]" />
                <div className="portrait-ring pointer-events-none absolute inset-0 rounded-2xl" aria-hidden="true">
                  <div className="portrait-ring-beam" />
                </div>
              </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Obsidian Gradient-Rim Profile Console */}
          <Reveal delay={80} className="h-full [&>div]:h-full min-w-0 w-full">
            <div className="h-full min-w-0 w-full rounded-2xl bg-gradient-to-br from-white/[0.15] via-white/[0.05] to-ember/20 p-px shadow-[0_24px_70px_-38px_rgba(0,0,0,0.9)]">
              <div
                onMouseMove={handleSpotlightPointerMove}
                className="skill-tile relative flex h-full min-w-0 w-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0b0d13]/95 p-5 backdrop-blur-xl sm:p-7"
              >
                {/* Ambient Corner & Subtle Opposite Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(255,59,78,0.12),transparent_55%),radial-gradient(ellipse_at_100%_100%,rgba(56,189,248,0.08),transparent_55%)]"
                />

                {/* Segmented Pill Tab Navigation */}
                <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4 shrink-0">
                  <div
                    role="tablist"
                    aria-label="About section categories"
                    className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-white/[0.07] bg-white/[0.025] p-1 font-mono text-[11px] no-scrollbar scroll-smooth"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'bio'}
                      onClick={() => setActiveTab('bio')}
                      className={`relative shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 transition-all duration-300 ${
                        activeTab === 'bio'
                          ? 'border border-ember/40 bg-ember/15 font-medium text-paper shadow-[0_0_18px_-6px_rgba(255,59,78,0.65)]'
                          : 'border border-transparent text-muted hover:bg-white/[0.04] hover:text-paper'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="text-ember/80">&gt;_</span>
                        <span>Bio &amp; Skills</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'tech'}
                      onClick={() => setActiveTab('tech')}
                      className={`relative shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 transition-all duration-300 ${
                        activeTab === 'tech'
                          ? 'border border-ember/40 bg-ember/15 font-medium text-paper shadow-[0_0_18px_-6px_rgba(255,59,78,0.65)]'
                          : 'border border-transparent text-muted hover:bg-white/[0.04] hover:text-paper'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="text-ember/80">&lt;/&gt;</span>
                        <span>Java &amp; DSA</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'education'}
                      onClick={() => setActiveTab('education')}
                      className={`relative shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 transition-all duration-300 ${
                        activeTab === 'education'
                          ? 'border border-ember/40 bg-ember/15 font-medium text-paper shadow-[0_0_18px_-6px_rgba(255,59,78,0.65)]'
                          : 'border border-transparent text-muted hover:bg-white/[0.04] hover:text-paper'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <GraduationCap className="h-3.5 w-3.5 text-ember/85" />
                        <span>Education</span>
                      </span>
                    </button>
                  </div>

                  <span className="hidden items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/75 sm:inline-flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember/80" />
                    <span>Profile · 01</span>
                  </span>
                </div>

                {/* Tab Content Body */}
                <div className="relative flex flex-1 flex-col pt-5 sm:pt-6 min-w-0 w-full">
                  {activeTab === 'bio' && (
                    <div key="bio" className="skill-panel flex flex-1 flex-col justify-between gap-5">
                      <div className="space-y-5">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ember">
                            <span className="h-1.5 w-1.5 rounded-full bg-ember animate-pulse" />
                            <span>About Me</span>
                          </div>

                          <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-paper sm:text-2xl lg:text-[1.7rem]">
                            Building software with logic, speed, and clean architecture.
                          </h3>

                          <p className="mt-2.5 max-w-2xl text-xs sm:text-sm text-paper/75 leading-relaxed">
                            CS undergrad at <span className="font-medium text-paper">SRMU</span> combining{' '}
                            <span className="font-medium text-ember">Java &amp; DSA</span> problem-solving with{' '}
                            <span className="font-medium text-paper">MERN</span> full-stack engineering to ship fast, scalable web apps.
                          </p>
                        </div>

                        {/* 2x2 Glowing Pillar Cards (Clean Top Accent Hairline + Icon Pedestal) */}
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                          <div className="group/card relative overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-ember/35 hover:bg-white/[0.045]">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-ember/70 via-ember/20 to-transparent"
                            />
                            <div className="flex items-start gap-3">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ember/30 bg-ember/10 text-ember transition-transform duration-300 group-hover/card:scale-105">
                                <Braces className="h-3.5 w-3.5" />
                              </span>
                              <div className="min-w-0">
                                <h4 className="font-display text-xs font-semibold tracking-tight text-paper sm:text-[13px]">
                                  Java &amp; DSA
                                </h4>
                                <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">
                                  Trees, Graphs, DP &amp; Big-O optimization.
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="group/card relative overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-signal/35 hover:bg-white/[0.045]">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-signal/70 via-signal/20 to-transparent"
                            />
                            <div className="flex items-start gap-3">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-signal/30 bg-signal/10 text-signal transition-transform duration-300 group-hover/card:scale-105">
                                <Layers className="h-3.5 w-3.5" />
                              </span>
                              <div className="min-w-0">
                                <h4 className="font-display text-xs font-semibold tracking-tight text-paper sm:text-[13px]">
                                  Full-Stack MERN
                                </h4>
                                <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">
                                  React SPAs, Node/Express APIs &amp; MongoDB.
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="group/card relative overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-accent/35 hover:bg-white/[0.045]">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent/70 via-accent/20 to-transparent"
                            />
                            <div className="flex items-start gap-3">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent transition-transform duration-300 group-hover/card:scale-105">
                                <Cpu className="h-3.5 w-3.5" />
                              </span>
                              <div className="min-w-0">
                                <h4 className="font-display text-xs font-semibold tracking-tight text-paper sm:text-[13px]">
                                  Systems &amp; Cloud
                                </h4>
                                <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">
                                  DBMS, SQL, Operating Systems &amp; AWS.
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="group/card relative overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-emerald-400/35 hover:bg-white/[0.045]">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-emerald-400/70 via-emerald-400/20 to-transparent"
                            />
                            <div className="flex items-start gap-3">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-400 transition-transform duration-300 group-hover/card:scale-105">
                                <Trophy className="h-3.5 w-3.5" />
                              </span>
                              <div className="min-w-0">
                                <h4 className="font-display text-xs font-semibold tracking-tight text-paper sm:text-[13px]">
                                  Competitive Wins
                                </h4>
                                <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">
                                  1st at Algo Arena &amp; 2nd in Group at CodeX.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Frosted Core Stack Chips */}
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                              Core Stack
                            </p>
                            <button
                              type="button"
                              onClick={() => goToSection('skills')}
                              className="group inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ember"
                            >
                              <span>Full Stack</span>
                              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </button>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] text-paper/85">
                            {[
                              { name: 'Java 17', dot: 'bg-ember/90' },
                              { name: 'DSA', dot: 'bg-ember/90' },
                              { name: 'React.js', dot: 'bg-signal/90' },
                              { name: 'Node.js', dot: 'bg-emerald-400/90' },
                              { name: 'Express', dot: 'bg-paper/60' },
                              { name: 'MongoDB', dot: 'bg-emerald-400/90' },
                              { name: 'TypeScript', dot: 'bg-signal/90' },
                              { name: 'Tailwind CSS', dot: 'bg-signal/90' },
                              { name: 'SQL & AWS', dot: 'bg-accent/90' },
                            ].map((tech) => (
                              <span
                                key={tech.name}
                                className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-ink/60 px-2.5 py-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-white/[0.06] hover:text-paper"
                              >
                                <span className={`h-1 w-1 rounded-full ${tech.dot}`} />
                                <span>{tech.name}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Recessed Unified Telemetry Strip + Footer */}
                      <div className="space-y-3.5 pt-1">
                        <div className="grid grid-cols-1 divide-y divide-white/[0.07] overflow-hidden rounded-xl border border-white/[0.08] bg-ink/65 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                          <a
                            href={siteConfig.leetcode}
                            target="_blank"
                            rel="noreferrer noopener"
                            title={`Live synced from LeetCode (${leetcode.easySolved} Easy · ${leetcode.mediumSolved} Medium · ${leetcode.hardSolved} Hard)`}
                            className="group relative flex flex-col justify-between px-4 py-3.5 transition-colors hover:bg-white/[0.03]"
                          >
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-ember sm:text-[9px]">
                                {leetcode.isLive && (
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]"
                                  />
                                )}
                                <span>LeetCode</span>
                              </span>
                              <ArrowUpRight className="h-3 w-3 text-muted/60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember" />
                            </div>
                            <div className="mt-1.5 flex items-baseline justify-between gap-2">
                              <span className="font-display text-2xl font-bold tabular-nums text-paper transition-colors group-hover:text-ember">
                                {leetcode.totalSolved}
                              </span>
                              <span className="font-mono text-[9px] tracking-wider text-muted/80 tabular-nums">
                                <span className="text-emerald-400/90">{leetcode.easySolved}E</span>
                                {' · '}
                                <span className="text-amber-400/90">{leetcode.mediumSolved}M</span>
                                {' · '}
                                <span className="text-ember/90">{leetcode.hardSolved}H</span>
                              </span>
                            </div>
                          </a>

                          <div className="flex flex-col justify-between px-4 py-3.5">
                            <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted sm:text-[9px]">
                              CGPA · SRMU
                            </span>
                            <div className="mt-1.5 flex items-baseline gap-1.5">
                              <span className="font-display text-2xl font-bold text-ember">
                                {siteConfig.cgpa}
                              </span>
                              <span className="font-mono text-[9.5px] uppercase tracking-wider text-muted/75">
                                / 10
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-col justify-between px-4 py-3.5">
                            <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted sm:text-[9px]">
                              B.Tech CSE
                            </span>
                            <div className="mt-1.5 flex items-baseline justify-between gap-2">
                              <span className="font-display text-xl font-bold text-paper sm:text-[1.35rem]">
                                {siteConfig.batch}
                              </span>
                              <span className="font-mono text-[8.5px] uppercase tracking-wider text-signal/90">
                                {siteConfig.academicYear}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5 text-xs font-mono">
                          <div className="flex items-center gap-2 text-muted">
                            <MapPin className="h-3.5 w-3.5 text-ember shrink-0" />
                            <span>{siteConfig.location}</span>
                          </div>
                          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2.5 py-1 text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[10px] uppercase tracking-wider">Open to SDE Roles</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'tech' && (
                    <div key="tech" className="skill-panel flex flex-1 flex-col justify-between gap-5 min-w-0 w-full">
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ember">
                            <Code2 className="h-3.5 w-3.5 text-ember shrink-0" />
                            <span>Java &amp; Engineering Stack</span>
                          </div>

                          <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-paper sm:text-2xl lg:text-[1.7rem]">
                            Problem-solving meets full-stack architecture.
                          </h3>

                          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-paper/75">
                            Daily DSA practice in Java paired with building fast, production-ready web apps.
                          </p>
                        </div>

                        {/* 3 Interactive Glass Focus Cards */}
                        <div className="space-y-2.5">
                          <div className="group flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-ember/30 hover:bg-white/[0.05]">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ember/30 bg-ember/10">
                              <Trophy className="h-4 w-4 text-ember transition-transform duration-300 group-hover:scale-110" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="font-display text-sm font-semibold tracking-tight text-paper sm:text-base">
                                  Java &amp; Algorithmic DSA
                                </h4>
                                <span className="rounded-md bg-ember/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-ember">
                                  {leetcode.totalSolved} Solved · Java 17
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-muted leading-relaxed">
                                Arrays, Two Pointers, Linked Lists, Trees &amp; DP with Big-O optimization.
                              </p>
                              <p className="mt-1.5 font-mono text-[10px] text-paper/65">
                                Java 17 <span className="text-ember/70">·</span> Trees &amp; Graphs <span className="text-ember/70">·</span> Dynamic Programming <span className="text-ember/70">·</span> Big-O
                              </p>
                            </div>
                          </div>

                          <div className="group flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-signal/30 hover:bg-white/[0.05]">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-signal/30 bg-signal/10">
                              <Layers className="h-4 w-4 text-signal transition-transform duration-300 group-hover:scale-110" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="font-display text-sm font-semibold tracking-tight text-paper sm:text-base">
                                  Full-Stack MERN
                                </h4>
                                <span className="rounded-md bg-signal/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-signal">
                                  React 18 · Node.js
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-muted leading-relaxed">
                                Responsive React UIs backed by Express REST APIs, JWT auth &amp; MongoDB.
                              </p>
                              <p className="mt-1.5 font-mono text-[10px] text-paper/65">
                                React <span className="text-signal/70">·</span> Node.js <span className="text-signal/70">·</span> Express <span className="text-signal/70">·</span> MongoDB <span className="text-signal/70">·</span> Tailwind CSS
                              </p>
                            </div>
                          </div>

                          <div className="group flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-accent/30 hover:bg-white/[0.05]">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
                              <Cpu className="h-4 w-4 text-accent transition-transform duration-300 group-hover:scale-110" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="font-display text-sm font-semibold tracking-tight text-paper sm:text-base">
                                  CS Fundamentals &amp; Cloud
                                </h4>
                                <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-accent">
                                  DBMS · OS · AWS
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-muted leading-relaxed">
                                Database normalization, SQL queries, OS concepts, networking &amp; AWS.
                              </p>
                              <p className="mt-1.5 font-mono text-[10px] text-paper/65">
                                DBMS &amp; SQL <span className="text-accent/70">·</span> OS <span className="text-accent/70">·</span> Computer Networks <span className="text-accent/70">·</span> AWS <span className="text-accent/70">·</span> Git
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Exploring Strip & Footer */}
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 text-xs font-mono">
                          <span className="inline-flex items-center gap-1.5 text-ember font-medium shrink-0">
                            <Sparkles className="h-3.5 w-3.5 self-center" />
                            <span>Exploring:</span>
                          </span>
                          <span className="text-paper/75">
                            Graph Algorithms (BFS/DFS, Dijkstra), TypeScript &amp; Docker.
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 text-xs font-mono">
                          <span className="text-muted text-[11px] sm:text-xs">
                            Live deployments &amp; system architectures
                          </span>
                          <button
                            type="button"
                            onClick={() => goToSection('projects')}
                            className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-paper transition-colors hover:text-ember"
                          >
                            <span>Explore Projects</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'education' && (
                    <div key="education" className="skill-panel flex flex-1 flex-col justify-between gap-5">
                      <div className="space-y-5">
                        {/* Academic Hero Card */}
                        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
                          <div>
                            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ember">
                              <GraduationCap className="h-3.5 w-3.5 text-ember" />
                              <span>Academic Profile</span>
                            </div>
                            <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-paper sm:text-xl">
                              B.Tech in Computer Science &amp; Engineering
                            </h3>
                            <p className="mt-1 text-xs sm:text-sm text-muted">
                              <span className="text-paper/90 font-medium">{siteConfig.university} (SRMU)</span>
                              <span className="mx-2 text-line/30">·</span>
                              <span className="font-mono text-xs">{siteConfig.academicYear} · {siteConfig.batch}</span>
                            </p>
                          </div>

                          <div className="rounded-xl border border-ember/30 bg-ember/10 px-4 py-2.5 text-center">
                            <span className="block font-mono text-[8.5px] uppercase tracking-[0.16em] text-ember/90">
                              CGPA
                            </span>
                            <div className="mt-0.5 flex items-baseline justify-center gap-1">
                              <span className="font-display text-2xl font-bold text-paper sm:text-3xl">{siteConfig.cgpa}</span>
                              <span className="font-mono text-[10px] text-muted">/ 10</span>
                            </div>
                          </div>
                        </div>

                        {/* Honors List */}
                        <div>
                          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                            Competitive Coding &amp; Honors
                          </p>

                          <div className="mt-2.5 space-y-2">
                            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 text-xs sm:text-sm transition-colors hover:border-ember/30">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Trophy className="h-3.5 w-3.5 shrink-0 text-ember" />
                                <span className="font-semibold text-paper">Algo Arena</span>
                                <span className="hidden sm:inline text-xs text-muted truncate">· University algorithmic coding</span>
                              </div>
                              <span className="shrink-0 rounded-md bg-ember/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-ember">
                                1st Place
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 text-xs sm:text-sm transition-colors hover:border-signal/30">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Award className="h-3.5 w-3.5 shrink-0 text-signal" />
                                <span className="font-semibold text-paper">CodeX</span>
                                <span className="hidden sm:inline text-xs text-muted truncate">· Selected at VIVEKA 5.0 · DSA problem solving</span>
                              </div>
                              <span className="shrink-0 rounded-md bg-signal/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-signal">
                                2nd in Group
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 text-xs sm:text-sm transition-colors hover:border-accent/30">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <Sparkles className="h-3.5 w-3.5 shrink-0 text-accent" />
                                <span className="font-semibold text-paper">VIVEKA 5.0</span>
                                <span className="hidden sm:inline text-xs text-muted truncate">· Debugging among 150+ participants</span>
                              </div>
                              <span className="shrink-0 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-accent">
                                3rd Place
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Core Coursework Chips */}
                        <div>
                          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                            Core Coursework
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px] text-paper/85">
                            {[
                              'DSA',
                              'DAA',
                              'OOP (Java)',
                              'DBMS & SQL',
                              'Operating Systems',
                              'Computer Networks',
                              'Software Engineering',
                              'Cloud (AWS)',
                            ].map((subj) => (
                              <span
                                key={subj}
                                className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.05] bg-white/[0.03] px-2.5 py-1 transition-colors hover:border-ember/35 hover:text-paper"
                              >
                                <span className="h-1 w-1 rounded-full bg-ember/80" />
                                <span>{subj}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Footer Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 text-xs font-mono">
                        <span className="text-muted text-[11px] sm:text-xs">
                          Campus photos &amp; verified awards
                        </span>
                        <button
                          type="button"
                          onClick={() => goToSection('moments')}
                          className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-paper transition-colors hover:text-ember"
                        >
                          <span>Academic Gallery</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
