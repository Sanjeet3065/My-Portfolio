import { useState, useRef, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Github,
  ArrowUpRight,
  Eye,
} from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCoverflow, Navigation, Pagination, Keyboard, A11y } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'

import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

import type { Project } from '../../types'
import { ProjectArtwork } from './ProjectArtwork'
import { scrollToTop } from '../../lib/scroll'

interface SkiperPerspectiveCarouselProps {
  projects: Project[]
}

export function SkiperPerspectiveCarousel({ projects }: SkiperPerspectiveCarouselProps) {
  const navigate = useNavigate()
  const swiperRef = useRef<SwiperType | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    setActiveIndex(0)
    if (swiperRef.current) {
      if (swiperRef.current.params.loop && projects.length > 2) {
        swiperRef.current.slideToLoop(0, 0)
      } else {
        swiperRef.current.slideTo(0, 0)
      }
    }
  }, [projects])

  const activeProject = projects[activeIndex] || projects[0]

  const handleSlideClick = useCallback(
    (e: React.MouseEvent<HTMLElement>, slug: string) => {
      const swiper = swiperRef.current
      if (!swiper || swiper.animating) return

      const slideEl = e.currentTarget
      const slideRect = slideEl.getBoundingClientRect()
      const slideCenter = slideRect.left + slideRect.width / 2

      const containerEl = swiper.el
      const containerRect = containerEl.getBoundingClientRect()
      const containerCenter = containerRect.left + containerRect.width / 2

      const diff = slideCenter - containerCenter
      const threshold = Math.min(50, slideRect.width * 0.15)

      if (diff < -threshold) {
        swiper.slidePrev()
      } else if (diff > threshold) {
        swiper.slideNext()
      } else {
        window.scrollTo(0, 0)
        scrollToTop(true)
        navigate(`/projects/${slug}`)
      }
    },
    [navigate],
  )

  if (!projects || projects.length === 0) {
    return null
  }

  const isLoopable = projects.length > 2

  return (
    <div className="relative w-full">
      {/* 3D Coverflow Carousel */}
      <div className="relative mx-auto w-full max-w-6xl">
        <Swiper
          key={projects.map((p) => p.slug).join(',')}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex)
          }}
          modules={[EffectCoverflow, Navigation, Pagination, Keyboard, A11y]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          slideToClickedSlide={false}
          loop={isLoopable}
          speed={550}
          keyboard={{ enabled: true }}
          coverflowEffect={{
            rotate: 30,
            stretch: 0,
            depth: 120,
            modifier: 1,
            scale: 0.88,
            slideShadows: true,
          }}
          navigation={{
            prevEl: '.skiper-prev-btn',
            nextEl: '.skiper-next-btn',
          }}
          pagination={{
            el: '.skiper-pagination-container',
            clickable: true,
            bulletClass: 'skiper-bullet',
            bulletActiveClass: 'skiper-bullet-active',
          }}
          className="skiper-coverflow !overflow-visible !py-4"
        >
          {projects.map((project, index) => {
            const isActive = index === activeIndex

            return (
              <SwiperSlide
                key={project.slug}
                className="!h-auto !w-[82vw] max-w-[320px] cursor-pointer select-none transition-all duration-500 sm:!w-[410px] sm:max-w-none md:!w-[450px] lg:!w-[490px]"
                onClick={(e) => handleSlideClick(e, project.slug)}
              >
                <div
                  className={`group relative overflow-hidden rounded-2xl border transition-all duration-500 ${
                    isActive
                      ? 'border-ember/55 bg-surface/90 shadow-[0_14px_45px_-14px_rgba(255,59,78,0.45)]'
                      : 'border-line/15 bg-surface/45 opacity-65 hover:border-line/30 hover:opacity-90'
                  }`}
                >
                  {/* 16:9 Media Preview */}
                  <div
                    className={`relative aspect-[16/9] w-full overflow-hidden ${
                      project.slug === 'weather-application' ? 'bg-[#061626]' : 'bg-surface'
                    }`}
                  >
                    {project.image ? (
                      <picture className="block h-full w-full">
                        <source
                          srcSet={project.image.replace(/\.(jpg|jpeg|png)$/i, '.webp')}
                          type="image/webp"
                        />
                        <img
                          src={project.image}
                          alt={project.imageAlt ?? `${project.title} project preview`}
                          className={`h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03] ${
                            project.slug === 'weather-application' ? 'object-contain' : 'object-cover'
                          }`}
                          loading="lazy"
                          decoding="async"
                        />
                      </picture>
                    ) : (
                      <ProjectArtwork
                        variant={project.artwork}
                        accent={project.accent}
                        label={`Abstract artwork for the ${project.title} project`}
                        className="transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                      />
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-55" />

                    {/* Top Floating Badges */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between sm:inset-x-3.5 sm:top-3.5">
                      <span className="rounded-full border border-white/10 bg-ink/80 px-2.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-paper/90 backdrop-blur-md">
                        {project.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] backdrop-blur-md ${
                          project.status === 'Completed'
                            ? 'border-line/20 bg-ink/80 text-paper/85'
                            : project.status === 'In Development'
                              ? 'border-accent/35 bg-ink/80 text-accent'
                              : 'border-line/15 bg-ink/80 text-muted'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.status === 'Completed'
                              ? 'bg-emerald-400'
                              : project.status === 'In Development'
                                ? 'bg-accent shadow-[0_0_8px_rgba(56,189,248,0.8)]'
                                : 'bg-muted'
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>

                    {/* Hover CTA on Active Card */}
                    {isActive && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-ember/60 bg-ink/85 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-paper shadow-lg">
                          <Eye className="h-3.5 w-3.5 text-ember" />
                          Open Case Study
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Uniform Height Slide Footer */}
                  <div className="border-t border-line/10 bg-[#0b0c12]/90 px-4 py-3 sm:px-4.5 sm:py-3.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
                      <span className="truncate">{project.category}</span>
                      <span className="shrink-0 text-muted/75">{project.year}</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <h3
                        className={`display truncate text-base font-bold tracking-tight transition-colors sm:text-lg ${
                          isActive ? 'text-paper group-hover:text-ember' : 'text-paper/85'
                        }`}
                      >
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 transition-all duration-300 ${
                          isActive
                            ? 'text-ember group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                            : 'text-muted/50'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>

        {/* Minimal Carousel Navigation Controls */}
        <div className="mt-4 flex items-center justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-line/15 bg-surface/60 px-3.5 py-1.5 backdrop-blur-md sm:gap-4">
            <button
              type="button"
              className="skiper-prev-btn group flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:h-8 sm:w-8"
              aria-label="Previous project slide"
            >
              <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            </button>

            <div className="skiper-pagination-container flex items-center gap-1.5" />

            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted tabular-nums">
              <span className="font-semibold text-paper">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="mx-1 text-line/35">/</span>
              <span>{String(projects.length).padStart(2, '0')}</span>
            </span>

            <button
              type="button"
              className="skiper-next-btn group flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:h-8 sm:w-8"
              aria-label="Next project slide"
            >
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Box-Free Editorial Active Project Details Panel */}
      {activeProject && (
        <div className="mx-auto mt-8 border-t border-line/10 pt-7 sm:mt-10 sm:pt-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                <span className="font-semibold text-ember">{activeProject.number}</span>
                <span className="text-line/30">/</span>
                <span className="text-paper/85">{activeProject.category}</span>
                <span className="text-line/30">·</span>
                <span>{activeProject.year}</span>
                <span className="text-line/30">·</span>
                <span className="inline-flex items-center gap-1.5 text-paper/80">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      activeProject.status === 'Completed'
                        ? 'bg-emerald-400'
                        : activeProject.status === 'In Development'
                          ? 'bg-accent'
                          : 'bg-muted'
                    }`}
                  />
                  {activeProject.status}
                </span>
              </div>

              <h2 className="mt-2.5 display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
                <Link
                  to={`/projects/${activeProject.slug}`}
                  onClick={() => {
                    window.scrollTo(0, 0)
                    scrollToTop(true)
                  }}
                  className="group/title inline-flex items-center gap-2 transition-colors hover:text-ember"
                >
                  <span>{activeProject.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-ember transition-transform duration-300 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5" />
                </Link>
              </h2>

              <p className="mt-1.5 font-display text-sm leading-snug text-paper/90 sm:text-base">
                {activeProject.tagline}
              </p>

              <p className="mt-2.5 max-w-3xl text-xs leading-relaxed text-muted sm:text-sm">
                {activeProject.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 font-mono text-[10.5px] text-paper/75">
                {activeProject.tech.slice(0, 6).map((tech) => (
                  <span key={tech} className="inline-flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-ember/70" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Aligned Actions Column */}
            <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-stretch lg:min-w-[200px] lg:pt-1">
              <Link
                to={`/projects/${activeProject.slug}`}
                onClick={() => {
                  window.scrollTo(0, 0)
                  scrollToTop(true)
                }}
                className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-paper px-5 py-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink transition-all duration-300 hover:bg-ember hover:text-paper sm:text-[10px]"
              >
                <span>View Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              {activeProject.live && (
                <a
                  href={activeProject.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${activeProject.title} live demo`}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-ember/35 bg-ember/10 px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-paper transition-colors hover:border-ember hover:bg-ember/20 hover:text-ember"
                >
                  <Globe className="h-3.5 w-3.5 text-ember" />
                  <span>Live Demo</span>
                </a>
              )}

              {activeProject.github && (
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${activeProject.title} GitHub repository`}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-line/15 px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-ember/40 hover:text-paper"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Custom Styles for Swiper Pagination & 3D Shadows */}
      <style>{`
        .skiper-bullet {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          background-color: rgba(255, 255, 255, 0.2);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .skiper-bullet:hover {
          background-color: rgba(255, 255, 255, 0.45);
        }
        .skiper-bullet-active {
          width: 22px;
          background-color: #ff3b4e !important;
          box-shadow: 0 0 10px rgba(255, 59, 78, 0.75);
        }
        .swiper-slide-shadow-left,
        .swiper-slide-shadow-right {
          background: rgba(10, 10, 15, 0.75) !important;
          border-radius: 1rem;
          pointer-events: none !important;
        }
      `}</style>
    </div>
  )
}
