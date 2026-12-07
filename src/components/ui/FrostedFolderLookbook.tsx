import { useEffect, useId, useMemo, useRef, useState, type PointerEvent } from 'react'
import { ArrowLeft, Expand, X } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import type { MomentPhoto } from '../../types'
import { computePolaroidFan, MAX_FOLDER_PHOTOS } from './frostedFolderLayout'

interface FrostedFolderLookbookProps {
  fileNumber: string
  title: string
  subtitle: string
  photos: MomentPhoto[]
  resetKey: string
  defaultOpen?: boolean
}

export function FrostedFolderLookbook({
  fileNumber,
  title,
  subtitle,
  photos,
  resetKey,
  defaultOpen = false,
}: FrostedFolderLookbookProps) {
  const rawId = useId()
  const clipGradientId = `silverClip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const reduced = useReducedMotion()
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const [zoomedPhoto, setZoomedPhoto] = useState<MomentPhoto | null>(null)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const coverRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 38, active: false })

  useEffect(() => {
    setIsOpen(defaultOpen)
    setZoomedPhoto(null)
    setHoveredCard(null)
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 38, active: false })
  }, [resetKey, defaultOpen])

  useEffect(() => {
    if (!zoomedPhoto) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopImmediatePropagation()
      setZoomedPhoto(null)
    }
    window.addEventListener('keydown', handleKeyDown, true)
    return () => window.removeEventListener('keydown', handleKeyDown, true)
  }, [zoomedPhoto])

  const visiblePhotos = useMemo(() => photos.slice(0, MAX_FOLDER_PHOTOS), [photos])
  const fanSlots = useMemo(() => computePolaroidFan(visiblePhotos.length), [visiblePhotos.length])
  const isMultiRow = visiblePhotos.length > 4

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || isOpen || event.pointerType !== 'mouse') return
    const el = coverRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width
    const ny = (event.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - ny) * 11,
      ry: (nx - 0.5) * 13,
      sx: Math.round(nx * 100),
      sy: Math.round(ny * 100),
      active: true,
    })
  }

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 38, active: false })
  }

  const toggleOpen = () => {
    setZoomedPhoto(null)
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 38, active: false })
    setIsOpen((prev) => !prev)
  }

  return (
    <div className="relative flex min-h-[375px] w-full flex-col items-center justify-between overflow-hidden bg-[#06070B] px-4 pb-5 pt-12 sm:min-h-[460px] sm:px-6 sm:pb-6 sm:pt-9 lg:min-h-[520px]">
      {/* Studio Crimson-Violet Ambient Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(255,59,78,0.16),rgba(139,92,246,0.11)_42%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:44px_44px] [mask-image:radial-gradient(ellipse_at_50%_50%,#000_35%,transparent_80%)]"
      />

      {/* Interactive 3D Frosted Folder Stage */}
      <div className="folder-perspective relative flex flex-1 w-full items-center justify-center py-2">
        <div
          ref={coverRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={!isOpen ? toggleOpen : undefined}
          role={!isOpen ? 'button' : undefined}
          tabIndex={!isOpen ? 0 : undefined}
          aria-label={!isOpen ? `Open ${title} photo folder` : undefined}
          onKeyDown={
            !isOpen
              ? (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    toggleOpen()
                  }
                }
              : undefined
          }
          style={{
            transform: isOpen
              ? 'translateX(50%)'
              : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
          className={`folder-preserve-3d relative h-[188px] w-[142px] transition-transform duration-700 ease-editorial sm:h-[296px] sm:w-[224px] ${
            !isOpen ? 'cursor-pointer' : ''
          }`}
        >
          {/* Back Obsidian Cover Board */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[10px] border border-white/10 bg-[#120D14] shadow-[0_28px_60px_-14px_rgba(0,0,0,0.92),0_0_40px_-14px_rgba(255,59,78,0.28)]"
          />

          {/* Staggered White Paper Stack Peeking Out + Ruled Inner Page */}
          <div
            aria-hidden="true"
            className="absolute -top-2 left-2 right-0.5 bottom-1 rounded-[4px] bg-[#E5E7EB]/90 shadow-md transition-transform duration-700 ease-editorial"
            style={{
              transform: isOpen ? 'rotate(0.5deg) translate(2px, 1px)' : 'rotate(-1.8deg)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute -right-2 top-1 bottom-1 left-2 rounded-[4px] bg-[#ECEEF2]/95 shadow-md transition-transform duration-700 ease-editorial"
            style={{
              transform: isOpen ? 'rotate(-0.6deg) translate(3px, 2px)' : 'rotate(1.6deg)',
            }}
          />
          <div
            aria-hidden="true"
            className="folder-ruled-paper absolute inset-y-1.5 left-3 right-0.5 rounded-[5px] border border-slate-300/60 shadow-[0_6px_18px_rgba(0,0,0,0.28)]"
          />

          {/* Swinging Translucent Frosted Crimson-Obsidian Front Cover */}
          <div
            onClick={isOpen ? toggleOpen : undefined}
            style={{
              transformOrigin: 'left center',
              transform: isOpen ? 'rotateY(-182deg) translateZ(0px)' : 'rotateY(0deg) translateZ(2px)',
              zIndex: isOpen ? 10 : 25,
            }}
            className={`folder-preserve-3d absolute inset-0 rounded-l-[6px] rounded-r-[11px] transition-transform duration-700 ease-editorial ${
              isOpen ? 'cursor-pointer' : ''
            }`}
          >
            {/* Front Face */}
            <div
              className="absolute inset-0 overflow-hidden rounded-l-[6px] rounded-r-[11px] border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.28),0_20px_44px_-14px_rgba(0,0,0,0.85)] backdrop-blur-md"
              style={{
                backfaceVisibility: 'hidden',
                background:
                  'linear-gradient(148deg, rgba(255, 59, 78, 0.28) 0%, rgba(28, 16, 29, 0.78) 46%, rgba(139, 92, 246, 0.24) 100%)',
              }}
            >
              {/* Frosted Plastic Grain Texture */}
              <div
                aria-hidden="true"
                className="folder-cover-noise pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
              />

              {/* Interactive Specular Sheen Following Cursor */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: tilt.active ? 1 : 0.45,
                  background: `radial-gradient(circle 180px at ${tilt.sx}% ${tilt.sy}%, rgba(255,255,255,0.28), rgba(255,59,78,0.12) 38%, transparent 72%)`,
                }}
              />

              {/* Left Ribbed Spine Hinge */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-3.5 border-r border-white/15 sm:w-4"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.03) 2px, rgba(0,0,0,0.28) 4px)',
                }}
              />

              {/* Silver Paperclip at Top-Left */}
              <svg
                viewBox="0 0 24 64"
                aria-hidden="true"
                className="pointer-events-none absolute left-4 -top-1.5 h-10 w-3.5 drop-shadow-[0_3px_5px_rgba(0,0,0,0.65)] sm:left-5 sm:h-14 sm:w-5"
              >
                <defs>
                  <linearGradient id={clipGradientId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F8FAFC" />
                    <stop offset="50%" stopColor="#94A3B8" />
                    <stop offset="100%" stopColor="#E2E8F0" />
                  </linearGradient>
                </defs>
                <path
                  d="M7 10 V48 C7 55 17 55 17 48 V12 C17 6 9 6 9 12 V42 C9 46 15 46 15 42 V16"
                  fill="none"
                  stroke={`url(#${clipGradientId})`}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>

              {/* Cover Copy */}
              <div className="relative flex h-full flex-col justify-between p-3.5 pl-5 sm:p-5 sm:pl-7">
                <div className="pt-3.5 sm:pt-5">
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-white/95 sm:text-[11px] sm:tracking-[0.22em]">
                    FILE {fileNumber}
                  </p>
                  <p className="mt-1 line-clamp-2 font-mono text-[8.5px] uppercase leading-snug tracking-[0.12em] text-paper/85 sm:mt-1.5 sm:text-[10px] sm:tracking-[0.14em]">
                    {title}
                  </p>
                  <p className="mt-0.5 line-clamp-1 font-mono text-[7.5px] uppercase tracking-[0.12em] text-paper/65 sm:text-[9px] sm:tracking-[0.14em]">
                    {subtitle}
                  </p>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <span className="font-mono text-[6.5px] uppercase tracking-[0.16em] text-paper/70 sm:text-[8px] sm:tracking-[0.18em]">
                    Handle with care
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-xs font-bold italic tracking-tight text-transparent [-webkit-text-stroke:0.9px_rgba(244,244,245,0.85)] sm:text-base"
                  >
                    Folio
                  </span>
                </div>
              </div>
            </div>

            {/* Inner Frosted Face (Visible Once Swung 180deg Open) */}
            <div
              className="absolute inset-0 overflow-hidden rounded-l-[11px] rounded-r-[6px] border border-white/15 backdrop-blur-md"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                background:
                  'linear-gradient(148deg, rgba(24, 15, 27, 0.92) 0%, rgba(45, 20, 34, 0.85) 55%, rgba(28, 19, 42, 0.9) 100%)',
              }}
            >
              <div
                aria-hidden="true"
                className="folder-cover-noise pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-3.5 border-l border-white/15 sm:w-4"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.03) 2px, rgba(0,0,0,0.28) 4px)',
                }}
              />
            </div>
          </div>

          {/* Polaroid Cards Fanning Out In Front of Both Open Halves */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center [--folder-row-scale:0.8] sm:[--folder-row-scale:1]"
            style={{
              transform: isOpen ? 'translate3d(-50%, 0px, 40px)' : 'translate3d(0%, 0px, -4px)',
              transformStyle: 'preserve-3d',
              zIndex: isOpen ? 30 : 5,
              transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {visiblePhotos.map((photo, idx) => {
              const slot = fanSlots[idx] ?? fanSlots[0]
              const isHovered = hoveredCard === idx
              const yPos = isHovered ? slot.yOffset - 12 : slot.yOffset
              const yExpr = isMultiRow ? `calc(${yPos}px * var(--folder-row-scale, 1))` : `${yPos}px`
              const hoverScale = isMultiRow ? 1.12 : 1.07
              const baseTransform = isOpen
                ? `translate3d(${slot.xPercent}%, ${yExpr}, ${isHovered ? 16 : 0}px) rotate(${
                    isHovered ? slot.rotateDeg * 0.3 : slot.rotateDeg
                  }deg) scale(${isHovered ? hoverScale : 1})`
                : 'translate3d(0%, 4px, 0px) rotate(0deg) scale(0.84)'

              return (
                <button
                  key={`${photo.src}-${idx}`}
                  type="button"
                  tabIndex={isOpen ? 0 : -1}
                  onClick={(event) => {
                    event.stopPropagation()
                    if (isOpen) setZoomedPhoto(photo)
                  }}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard((curr) => (curr === idx ? null : curr))}
                  aria-label={`Inspect ${photo.title}`}
                  style={{
                    transform: baseTransform,
                    opacity: isOpen ? 1 : 0,
                    zIndex: isHovered ? 50 : 12 + slot.zIndex,
                    transitionDelay: isOpen ? `${70 + idx * 45}ms` : '0ms',
                  }}
                  className={`group/polaroid absolute rounded-[4px] bg-[#F4F4F6] text-left shadow-[0_16px_34px_-10px_rgba(0,0,0,0.78)] ring-1 ring-black/10 transition-all duration-500 ease-editorial focus:outline-none ${
                    isMultiRow
                      ? 'w-[66px] p-1 pb-1.5 sm:w-[102px] sm:p-1.5 sm:pb-2'
                      : 'w-[88px] p-1.5 pb-2 sm:w-[138px] sm:p-2 sm:pb-2.5'
                  } ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
                >
                  <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[2px] bg-[#FAF8F3]">
                    <img
                      src={photo.src}
                      alt={photo.alt ?? photo.title}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                    <span className="pointer-events-none absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-ink/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/polaroid:opacity-100">
                      <Expand className="h-2.5 w-2.5" />
                    </span>
                  </div>
                  <div className={`flex items-baseline justify-between gap-1 px-0.5 ${isMultiRow ? 'mt-1' : 'mt-1.5'}`}>
                    <p
                      className={`truncate font-display font-bold tracking-tight text-[#111318] ${
                        isMultiRow ? 'text-[7px] sm:text-[9px]' : 'text-[8.5px] sm:text-[10px]'
                      }`}
                    >
                      {photo.title}
                    </p>
                    <span
                      className={`shrink-0 font-mono uppercase tracking-[0.08em] text-[#FF3B4E] ${
                        isMultiRow ? 'text-[5px] sm:text-[6.5px]' : 'text-[6px] sm:text-[7px]'
                      }`}
                    >
                      {photo.tag}
                    </span>
                  </div>
                  {photo.subtitle ? (
                    <p
                      className={`truncate px-0.5 font-body text-[#525866] ${
                        isMultiRow ? 'text-[6px] sm:text-[7.5px]' : 'text-[7px] sm:text-[8.5px]'
                      }`}
                    >
                      {photo.subtitle}
                    </p>
                  ) : null}
                </button>
              )
            })}
          </div>

          {/* Matte Black & Silver Binder Clip (Unclips & Slides Down-Right on Open) */}
          <div
            aria-hidden="true"
            style={{ transform: 'translate3d(0px, -50%, 4px)' }}
            className="pointer-events-none absolute right-[-11px] top-1/2 z-30"
          >
            <div
              className={`flex items-center transition-transform duration-700 ease-editorial ${
                isOpen
                  ? 'translate-x-[10px] translate-y-[92px] rotate-[132deg] sm:translate-x-[34px] sm:translate-y-[126px]'
                  : 'translate-x-0 translate-y-0 rotate-0'
              }`}
            >
              {/* Silver Wire Arms */}
              <div className="-mr-1 h-5 w-6 rounded-l-full border-2 border-r-0 border-slate-300/90 shadow-sm sm:h-7 sm:w-8" />
              {/* Matte Black Metal Clamp */}
              <div className="h-8 w-3.5 rounded-[3px] border border-white/15 bg-gradient-to-b from-zinc-700 via-zinc-900 to-black shadow-[0_6px_14px_rgba(0,0,0,0.8)] sm:h-10 sm:w-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Open / Close Control Pill + Hint */}
      <div className="relative z-20 flex flex-col items-center gap-1.5 pt-1">
        <button
          type="button"
          onClick={toggleOpen}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-paper/85 transition-all duration-200 hover:border-ember/50 hover:bg-ember/10 hover:text-white"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(255,59,78,0.95)]" />
          <span>{isOpen ? 'Close File' : 'Open File'}</span>
        </button>
        <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted/70">
          {isOpen
            ? `Click any photo (${visiblePhotos.length}) to zoom`
            : 'Move pointer · Click folder to open'}
        </span>
      </div>

      {/* Polaroid Lightbox Preview Overlay */}
      {zoomedPhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Zoomed preview: ${zoomedPhoto.title}`}
          onClick={() => setZoomedPhoto(null)}
          className="absolute inset-0 z-40 flex flex-col justify-between bg-[#08090D]/95 p-4 backdrop-blur-xl sm:p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setZoomedPhoto(null)
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-ember/50 hover:text-ember"
            >
              <ArrowLeft className="h-3 w-3" />
              <span>Back to Folder</span>
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setZoomedPhoto(null)
              }}
              aria-label="Close zoomed photo"
              className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-muted transition-colors hover:border-ember/50 hover:text-ember"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            onClick={(event) => event.stopPropagation()}
            className="mx-auto my-2 flex min-h-0 flex-1 items-center justify-center"
          >
            <img
              src={zoomedPhoto.src}
              alt={zoomedPhoto.alt ?? zoomedPhoto.title}
              className="max-h-full max-w-full rounded-lg border border-white/15 bg-[#FAF8F3] object-contain shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
            />
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-2.5 font-mono text-[10px]">
            <span className="truncate font-semibold text-paper">{zoomedPhoto.title}</span>
            <span className="shrink-0 uppercase tracking-[0.14em] text-ember">
              {zoomedPhoto.subtitle ?? zoomedPhoto.tag}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  )
}
