import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BadgeCheck, FileText, Trophy } from 'lucide-react'
import { moments } from '../../data/moments'
import type { MomentCategory } from '../../types'
import CurvedLensCarousel, { type LensSlide } from '../ui/3d-curved-carousel'
import { Modal } from '../ui/Modal'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

type FilterId = 'all' | MomentCategory

const CATEGORY_META: Record<MomentCategory, { icon: typeof Trophy; colorClass: string }> = {
  Award: { icon: Trophy, colorClass: 'text-ember' },
  Certification: { icon: BadgeCheck, colorClass: 'text-accent' },
  Contest: { icon: FileText, colorClass: 'text-signal' },
}

export function WinningMoments() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [modalIndex, setModalIndex] = useState<number | null>(null)

  const carouselSlides = useMemo<LensSlide[]>(
    () =>
      moments.map((moment) => ({
        kicker: `${moment.rank} · ${moment.event}`,
        title: moment.title,
        caption: moment.description,
        image: moment.image,
        alt: moment.alt,
      })),
    [],
  )

  const filterTabs = useMemo(
    () => [
      { id: 'all' as const, label: 'All Moments', count: moments.length },
      {
        id: 'Award' as const,
        label: 'Awards',
        count: moments.filter((m) => m.category === 'Award').length,
      },
      {
        id: 'Certification' as const,
        label: 'Certifications',
        count: moments.filter((m) => m.category === 'Certification').length,
      },
      {
        id: 'Contest' as const,
        label: 'Contests',
        count: moments.filter((m) => m.category === 'Contest').length,
      },
    ],
    [],
  )

  const filteredMoments = useMemo(() => {
    if (activeFilter === 'all') return moments
    return moments.filter((m) => m.category === activeFilter)
  }, [activeFilter])

  const activeModalMoment = modalIndex !== null ? moments[modalIndex] : null
  const ModalIcon = activeModalMoment ? CATEGORY_META[activeModalMoment.category].icon : Award

  useEffect(() => {
    if (modalIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setModalIndex((current) => (current === null ? current : (current + 1) % moments.length))
      }
      if (event.key === 'ArrowLeft') {
        setModalIndex((current) =>
          current === null ? current : (current - 1 + moments.length) % moments.length,
        )
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [modalIndex])

  return (
    <section id="moments" className="section-pad relative overflow-hidden border-t border-line/10">
      <div className="pointer-events-none absolute right-0 top-16 h-[420px] w-[420px] rounded-full bg-ember/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute -left-24 bottom-24 h-[360px] w-[360px] rounded-full bg-accent/[0.05] blur-[130px]" />

      <div className="shell relative">
        <SectionHeading
          index="05"
          label="Moments"
          title={
            <>
              Proof, in
              <br />
              <span className="text-muted">winning moments.</span>
            </>
          }
          description="Competition floors, coding podiums, and verified certifications — captured in one place."
        />

        {/* Top Visual Section: 3D Curved Lens Carousel */}
        <Reveal delay={60}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-line/10 bg-[#08090d] shadow-[0_24px_80px_-40px_rgba(255,59,78,0.28)] sm:mt-12">
            <CurvedLensCarousel
              slides={carouselSlides}
              label="Moments Gallery"
              bend={0.55}
              background="#08090d"
              ink="#f4f4f5"
              height="clamp(440px, 62svh, 560px)"
              onChange={setCarouselIndex}
              onActiveClick={(idx) => setModalIndex(idx)}
            />
          </div>
        </Reveal>

        {/* Box-Free Underline Filter Bar */}
        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Moment categories"
            className="mt-10 flex items-center gap-5 sm:gap-7 overflow-x-auto border-b border-line/10 pb-3 font-mono text-xs no-scrollbar scroll-smooth sm:mt-12"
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
                    <span className={`text-[10px] ${active ? 'text-ember/90' : 'text-muted/60'}`}>
                      ({tab.count})
                    </span>
                  </span>
                  {active && (
                    <span className="absolute inset-x-0 -bottom-3 h-0.5 bg-ember shadow-[0_0_10px_rgba(255,59,78,0.8)]" />
                  )}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Box-Free Moments & Credentials List */}
        <div className="divide-y divide-line/10">
          {filteredMoments.map((moment) => {
            const globalIndex = moments.findIndex((m) => m.id === moment.id)
            const isCarouselActive = globalIndex === carouselIndex
            const CategoryIcon = CATEGORY_META[moment.category].icon
            const colorClass = CATEGORY_META[moment.category].colorClass

            return (
              <Reveal key={moment.id} delay={40}>
                <div className="group grid gap-4 py-6 sm:grid-cols-[56px_1fr_auto] sm:items-center sm:gap-8 sm:py-6.5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/65 tabular-nums">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isCarouselActive ? 'bg-ember shadow-[0_0_8px_rgba(255,59,78,0.9)]' : 'bg-line/20'
                      }`}
                    />
                    <span className={isCarouselActive ? 'text-paper font-medium' : ''}>
                      {String(globalIndex + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                      <span className={`inline-flex items-center gap-1.5 font-medium ${colorClass}`}>
                        <CategoryIcon className="h-3 w-3" />
                        <span>{moment.rank}</span>
                      </span>
                      <span className="text-line/30">·</span>
                      <span className="text-muted">{moment.issuer ?? moment.event}</span>
                      {moment.date && (
                        <>
                          <span className="text-line/30">·</span>
                          <span className="text-muted/80">{moment.date}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-paper transition-colors duration-200 group-hover:text-ember sm:text-xl">
                      {moment.title}
                    </h3>

                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
                      {moment.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 sm:justify-end">
                    {moment.verifyUrl && (
                      <a
                        href={moment.verifyUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-[36px] items-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-paper"
                      >
                        Verify
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setModalIndex(globalIndex)}
                      className="group/btn inline-flex min-h-[38px] items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/85 transition-colors hover:text-ember"
                    >
                      <span>View Record</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-ember transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Detailed Moment / Record Modal */}
      <Modal
        open={activeModalMoment !== null}
        onClose={() => setModalIndex(null)}
        label={activeModalMoment ? `${activeModalMoment.title} — ${activeModalMoment.rank}` : 'Moment record'}
        panelClassName="max-w-4xl"
      >
        {activeModalMoment && modalIndex !== null ? (
          <div className="grid overflow-hidden border border-line/10 bg-surface lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative aspect-[4/5] bg-ink">
              <img
                src={activeModalMoment.image}
                alt={activeModalMoment.alt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-8 p-6 sm:p-9">
              <div>
                <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                  <span>
                    Moment {String(modalIndex + 1).padStart(2, '0')} / {String(moments.length).padStart(2, '0')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ember">
                    <ModalIcon className="h-3 w-3" />
                    <span>{activeModalMoment.rank}</span>
                  </span>
                </div>

                <h3 className="display mt-6 text-3xl font-bold tracking-tight text-paper sm:text-4xl">
                  {activeModalMoment.title}
                </h3>

                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ember">
                  {activeModalMoment.event}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {activeModalMoment.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-line/10 pt-5">
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">Issuer</p>
                    <p className="mt-1 text-xs text-paper/85">{activeModalMoment.issuer ?? '—'}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">Category</p>
                    <p className="mt-1 text-xs text-paper/85">{activeModalMoment.category}</p>
                  </div>
                </div>

                {(activeModalMoment.certificate || activeModalMoment.verifyUrl) && (
                  <div className="mt-5 flex flex-wrap gap-4">
                    {activeModalMoment.certificate && (
                      <a
                        href={activeModalMoment.certificate}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ember hover:text-paper"
                      >
                        <span>View Certificate</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {activeModalMoment.verifyUrl && (
                      <a
                        href={activeModalMoment.verifyUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ember hover:text-paper"
                      >
                        <span>Verify Credential</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-line/10 pt-5">
                <button
                  type="button"
                  onClick={() => setModalIndex((modalIndex - 1 + moments.length) % moments.length)}
                  className="group inline-flex min-h-[40px] items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-paper"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalIndex((modalIndex + 1) % moments.length)}
                  className="group inline-flex min-h-[40px] items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-paper"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  )
}
