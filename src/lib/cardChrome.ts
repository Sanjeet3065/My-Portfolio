import type { MouseEvent } from 'react'

export type AccentTone = 'ember' | 'signal' | 'accent'

export interface AccentChrome {
  rimDefault: string
  rimActive: string
  cornerGlow: string
  iconShell: string
  iconColor: string
  labelText: string
  leftBar: string
  ctaText: string
}

export const ACCENT_CHROME: Record<AccentTone, AccentChrome> = {
  ember: {
    rimDefault: 'from-white/[0.13] via-white/[0.04] to-transparent hover:from-ember/45 hover:via-ember/15',
    rimActive: 'from-ember/55 via-ember/20 to-white/[0.04] shadow-[0_20px_50px_-28px_rgba(255,59,78,0.55)]',
    cornerGlow: 'bg-[radial-gradient(ellipse_at_0%_0%,rgba(255,59,78,0.14),transparent_62%)]',
    iconShell:
      'border-ember/30 bg-gradient-to-br from-ember/20 via-ember/[0.08] to-transparent shadow-[0_0_20px_-6px_rgba(255,59,78,0.55)]',
    iconColor: 'text-ember',
    labelText: 'text-ember',
    leftBar: 'border-ember/60',
    ctaText: 'text-paper/85 hover:text-ember',
  },
  signal: {
    rimDefault: 'from-white/[0.13] via-white/[0.04] to-transparent hover:from-signal/45 hover:via-signal/15',
    rimActive: 'from-signal/55 via-signal/20 to-white/[0.04] shadow-[0_20px_50px_-28px_rgba(56,189,248,0.45)]',
    cornerGlow: 'bg-[radial-gradient(ellipse_at_0%_0%,rgba(56,189,248,0.13),transparent_62%)]',
    iconShell:
      'border-signal/30 bg-gradient-to-br from-signal/20 via-signal/[0.08] to-transparent shadow-[0_0_20px_-6px_rgba(56,189,248,0.45)]',
    iconColor: 'text-signal',
    labelText: 'text-signal',
    leftBar: 'border-signal/60',
    ctaText: 'text-paper/85 hover:text-signal',
  },
  accent: {
    rimDefault: 'from-white/[0.13] via-white/[0.04] to-transparent hover:from-accent/45 hover:via-accent/15',
    rimActive: 'from-accent/55 via-accent/20 to-white/[0.04] shadow-[0_20px_50px_-28px_rgba(139,92,246,0.48)]',
    cornerGlow: 'bg-[radial-gradient(ellipse_at_0%_0%,rgba(139,92,246,0.14),transparent_62%)]',
    iconShell:
      'border-accent/30 bg-gradient-to-br from-accent/20 via-accent/[0.08] to-transparent shadow-[0_0_20px_-6px_rgba(139,92,246,0.5)]',
    iconColor: 'text-accent',
    labelText: 'text-accent',
    leftBar: 'border-accent/60',
    ctaText: 'text-paper/85 hover:text-accent',
  },
}

/** Updates CSS spotlight coordinates (`--mx`, `--my`) on `.skill-tile` cards without triggering re-renders. */
export function handleSpotlightPointerMove(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
