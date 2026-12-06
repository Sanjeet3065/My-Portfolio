import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BadgeCheck, Download, FileText, MoveHorizontal, Trophy } from 'lucide-react'
import { moments } from '../../data/moments'
import type { MomentCategory } from '../../types'
import CurvedLensCarousel, { type LensSlide } from '../ui/3d-curved-carousel'
import { Modal } from '../ui/Modal'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const CATEGORY_META: Record<MomentCategory, { icon: typeof Trophy }> = {
  Award: { icon: Trophy },
  Certification: { icon: BadgeCheck },
  Contest: { icon: FileText },
}

export function WinningMoments() {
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
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[72vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/[0.06] blur-[150px]" />

      <div className="shell relative">
        <SectionHeading
          index="05"
          label="Moments & Milestones"
          title={
            <>
              Winning moments
              <br />
              <span className="text-muted">&amp; milestones.</span>
            </>
          }
          description="Key competition moments, coding podiums, verified certifications, and milestones — captured in one place."
        />

        {/* Box-Free Top Gallery Header Bar */}
        <Reveal delay={40}>
          <div className="mt-12 flex items-center justify-between gap-4 border-t border-line/10 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:mt-16 sm:pt-7 sm:text-[9px] sm:tracking-[0.18em]">
            <span className="inline-flex items-center gap-2.5">
              <MoveHorizontal className="h-3.5 w-3.5 text-ember" />
              <span>Moments &amp; Milestones · {String(moments.length).padStart(2, '0')}</span>
            </span>
            <span className="text-muted/75">Drag · Click center card</span>
          </div>
        </Reveal>
      </div>

      {/* Full-Bleed Box-Free 3D Curved Lens Carousel */}
      <Reveal delay={80}>
        <div className="relative mt-5 sm:mt-8">
          <CurvedLensCarousel
            slides={carouselSlides}
            label="Moments & Milestones Gallery"
            bend={0.28}
            background="transparent"
            ink="#f4f4f5"
            height="clamp(440px, 59svh, 560px)"
            onActiveClick={(idx) => setModalIndex(idx)}
          />
        </div>
      </Reveal>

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
              {activeModalMoment.certificate ? (
                <a
                  href={activeModalMoment.certificate}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open ${activeModalMoment.title} high-resolution certificate PDF`}
                  className="group relative block h-full w-full"
                >
                  <img
                    src={activeModalMoment.image}
                    alt={activeModalMoment.alt}
                    className="h-full w-full object-contain transition-transform duration-500 ease-editorial group-hover:scale-[1.015]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/85 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-paper opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                    <span>Open High-Res PDF</span>
                    <ArrowUpRight className="h-3 w-3 text-ember" />
                  </span>
                </a>
              ) : (
                <img
                  src={activeModalMoment.image}
                  alt={activeModalMoment.alt}
                  className="h-full w-full object-cover"
                />
              )}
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
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {activeModalMoment.certificate && (
                      <>
                        <a
                          href={activeModalMoment.certificate}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 rounded-full border border-ember/40 bg-ember/[0.1] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-ember hover:bg-ember/20 hover:text-white"
                        >
                          <FileText className="h-3 w-3 text-ember" />
                          <span>View Certificate PDF</span>
                          <ArrowUpRight className="h-3 w-3 text-ember" />
                        </a>
                        <a
                          href={activeModalMoment.certificate}
                          download={`${activeModalMoment.id}-certificate.pdf`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line/20 bg-surface/60 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-ember/40 hover:text-paper"
                        >
                          <Download className="h-3 w-3 text-ember" />
                          <span>Download PDF</span>
                        </a>
                      </>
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
