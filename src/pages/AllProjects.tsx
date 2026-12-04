import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  GalleryHorizontal,
  Github,
  Globe,
  LayoutGrid,
  Sparkles,
} from 'lucide-react'
import { getProjectMediaPresentation, projects } from '../data/projects'
import { siteConfig } from '../config/site'
import { scrollToTop } from '../lib/scroll'
import { ProjectArtwork } from '../components/projects/ProjectArtwork'
import { SkiperPerspectiveCarousel } from '../components/projects/SkiperPerspectiveCarousel'

type FilterId = 'all' | 'live' | 'fullstack' | 'web'
type ViewMode = 'carousel' | 'grid'

const FULLSTACK_SLUGS = new Set(['polaris', 'connectly', 'krishi-suraksha', 'collab'])
const WEB_SLUGS = new Set(['weather-application', 'the-healthy-path', 'weather-forecast'])

export default function AllProjects() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all')
  const [viewMode, setViewMode] = useState<ViewMode>('carousel')

  useEffect(() => {
    const previousTitle = document.title
    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? ''

    document.title = `All Projects — ${siteConfig.name}`
    meta?.setAttribute(
      'content',
      'Explore the complete engineering archive of full-stack platforms, real-time architectures, digital twin platforms, and web apps built by Sanjeet Chauhan.',
    )

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    scrollToTop(true)

    return () => {
      document.title = previousTitle
      meta?.setAttribute('content', previousDescription)
    }
  }, [])

  const liveCount = useMemo(() => projects.filter((p) => Boolean(p.live)).length, [])

  const filterTabs = useMemo(
    () => [
      { id: 'all' as const, label: 'All Projects', count: projects.length },
      { id: 'live' as const, label: 'Live Deployed', count: liveCount },
      {
        id: 'fullstack' as const,
        label: 'Full-Stack & AI',
        count: projects.filter((p) => FULLSTACK_SLUGS.has(p.slug)).length,
      },
      {
        id: 'web' as const,
        label: 'Web & APIs',
        count: projects.filter((p) => WEB_SLUGS.has(p.slug)).length,
      },
    ],
    [liveCount],
  )

  const filteredProjects = useMemo(() => {
    switch (activeFilter) {
      case 'live':
        return projects.filter((p) => Boolean(p.live))
      case 'fullstack':
        return projects.filter((p) => FULLSTACK_SLUGS.has(p.slug))
      case 'web':
        return projects.filter((p) => WEB_SLUGS.has(p.slug))
      default:
        return projects
    }
  }, [activeFilter])

  return (
    <section className="relative min-h-[100svh] overflow-x-clip pt-20 sm:pt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,59,78,0.08),transparent_70%)]" />

      <div className="shell relative max-w-7xl pt-6 pb-8 sm:pt-10 sm:pb-10">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line/10 pb-3.5">
          <Link
            to="/"
            onClick={() => {
              window.scrollTo(0, 0)
              scrollToTop(true)
            }}
            className="group inline-flex min-h-[36px] items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-paper sm:text-[9.5px]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(255,59,78,0.9)]" />
            <span>Technical Archive · {String(projects.length).padStart(2, '0')} Projects</span>
          </div>
        </div>

        {/* Compact Editorial Header */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between sm:mt-8">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <span className="h-px w-6 bg-ember/70" />
              Selected Work
            </p>
            <h1 className="display mt-3 text-3xl font-bold tracking-tight text-paper sm:text-4xl lg:text-[2.75rem]">
              All Projects
            </h1>
            <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
              Full-stack platforms, real-time digital twins, and web applications built for real-world domains.
            </p>
          </div>

          <div className="flex items-center gap-6 border-l border-line/15 pl-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted md:text-right md:border-l-0 md:pl-0">
            <div>
              <span className="block text-[9px] text-muted/70">Archive</span>
              <span className="mt-0.5 block font-display text-lg font-bold text-paper sm:text-xl">
                {String(projects.length).padStart(2, '0')}
              </span>
            </div>
            <div className="h-7 w-px bg-line/15" />
            <div>
              <span className="block text-[9px] text-muted/70">Live Demos</span>
              <span className="mt-0.5 block font-display text-lg font-bold text-ember sm:text-xl">
                {String(liveCount).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        {/* Unified Box-Free Filter Tabs + View Mode Toggle */}
        <div className="mt-6 flex flex-col gap-3 border-b border-line/10 sm:mt-7 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Project categories"
            className="flex items-center gap-5 sm:gap-7 overflow-x-auto font-mono text-xs no-scrollbar scroll-smooth"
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
                  className={`relative pb-3 transition-colors duration-200 whitespace-nowrap ${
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
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-ember shadow-[0_0_10px_rgba(255,59,78,0.8)]" />
                  )}
                </button>
              )
            })}
          </div>

          {/* View Switcher */}
          <div
            role="group"
            aria-label="Project view layout"
            className="flex items-center gap-4 self-start pb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] sm:self-auto sm:pb-3"
          >
            <button
              type="button"
              onClick={() => setViewMode('carousel')}
              aria-pressed={viewMode === 'carousel'}
              className={`inline-flex items-center gap-1.5 pb-1 transition-colors ${
                viewMode === 'carousel'
                  ? 'text-ember font-medium'
                  : 'text-muted hover:text-paper'
              }`}
            >
              <GalleryHorizontal className="h-3.5 w-3.5" />
              <span>Carousel</span>
            </button>

            <span className="h-3 w-px bg-line/15" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 pb-1 transition-colors ${
                viewMode === 'grid'
                  ? 'text-ember font-medium'
                  : 'text-muted hover:text-paper'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {/* Main Projects Display */}
        {filteredProjects.length === 0 ? (
          <div className="my-16 border-y border-line/10 py-14 text-center">
            <Sparkles className="mx-auto h-5 w-5 text-ember" />
            <h3 className="display mt-4 text-xl text-paper">No projects found in this filter</h3>
            <p className="mx-auto mt-2 max-w-md text-xs text-muted sm:text-sm">
              Switch back to All Projects to browse the complete portfolio archive.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ember hover:text-paper"
            >
              Reset Filter
            </button>
          </div>
        ) : viewMode === 'carousel' ? (
          <div className="mt-6 sm:mt-8">
            <SkiperPerspectiveCarousel projects={filteredProjects} />
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const primaryUrl = project.live ?? project.github
              const media = getProjectMediaPresentation(project.slug)
              const mediaBody = (
                <>
                  {project.image ? (
                    <picture className="block h-full w-full">
                      <source
                        srcSet={project.image.replace(/\.(jpg|jpeg|png)$/i, '.webp')}
                        type="image/webp"
                      />
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? `${project.title} project preview`}
                        className={`h-full w-full transition-transform duration-700 ease-editorial ${
                          media.disableZoom ? '' : 'group-hover:scale-[1.03] '
                        }${media.fitClass}`}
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
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent ${media.overlayOpacityClass}`}
                  />
                  <div
                    className={`pointer-events-none absolute flex ${
                      media.isShowcaseBanner
                        ? 'right-3 top-3 flex-col items-end gap-1'
                        : 'inset-x-3 top-3 items-center justify-between'
                    }`}
                  >
                    <span className="rounded-full border border-white/10 bg-ink/80 px-2.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-paper/90 backdrop-blur-md">
                      {project.number}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line/20 bg-ink/80 px-2.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-paper/85 backdrop-blur-md">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          project.status === 'Completed'
                            ? 'bg-emerald-400'
                            : project.status === 'In Development'
                              ? 'bg-accent'
                              : 'bg-muted'
                        }`}
                      />
                      {project.status}
                    </span>
                  </div>
                </>
              )

              return (
                <article
                  key={project.slug}
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    {primaryUrl ? (
                      <a
                        href={primaryUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${project.title} preview`}
                        className={`relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-line/15 transition-all duration-500 group-hover:border-ember/45 group-hover:shadow-[0_14px_40px_-16px_rgba(255,59,78,0.4)] ${
                          media.bgClass
                        }`}
                      >
                        {mediaBody}
                      </a>
                    ) : (
                      <div
                        className={`relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-line/15 transition-all duration-500 group-hover:border-line/30 ${
                          media.bgClass
                        }`}
                      >
                        {mediaBody}
                      </div>
                    )}

                    <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      <span className="truncate">{project.category}</span>
                      <span className="shrink-0">{project.year}</span>
                    </div>

                    <h2 className="mt-1.5 display text-xl font-bold tracking-tight text-paper">
                      {primaryUrl ? (
                        <a
                          href={primaryUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 transition-colors hover:text-ember"
                        >
                          <span>{project.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-ember opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        </a>
                      ) : (
                        <span>{project.title}</span>
                      )}
                    </h2>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 space-y-3 pt-3 border-t border-line/10">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-paper/70">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span key={tech} className="inline-flex items-center gap-1.5">
                          <span className="h-1 w-1 rounded-full bg-ember/70" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] uppercase tracking-[0.14em]">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 text-paper transition-colors hover:text-ember"
                        >
                          <Globe className="h-3 w-3 text-ember" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-paper"
                        >
                          <Github className="h-3 w-3" />
                          <span>Code</span>
                        </a>
                      )}

                      {!project.live && !project.github && (
                        <span className="text-muted/70">{project.status}</span>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* Bottom Footer Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted sm:mt-12">
          <Link
            to="/"
            onClick={() => {
              window.scrollTo(0, 0)
              scrollToTop(true)
            }}
            className="group inline-flex items-center gap-2 transition-colors hover:text-paper"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Homepage</span>
          </Link>

          <span>
            Showing {String(filteredProjects.length).padStart(2, '0')} of {String(projects.length).padStart(2, '0')} Projects
          </span>
        </div>
      </div>
    </section>
  )
}
