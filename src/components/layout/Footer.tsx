import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Share2 } from 'lucide-react'
import { siteConfig, socialLinks } from '../../config/site'
import { scrollToTop } from '../../lib/scroll'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { copyShareText, sharePortfolio } from '../../lib/share'

export function Footer() {
  const [copiedLink, setCopiedLink] = useState(false)
  const copyLinkTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyLinkTimerRef.current !== null) {
        window.clearTimeout(copyLinkTimerRef.current)
      }
    }
  }, [])
  const { goToSection, goHome } = useSectionNavigation()
  const year = new Date().getFullYear()

  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-line/10 bg-ink">
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[80vw] -translate-x-1/2 rounded-full bg-ember/[0.06] blur-[120px]" />

      <div className="shell relative py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.9fr_1.05fr] lg:items-start lg:gap-12">
          {/* Column 1: Brand & Academic Info */}
          <div className="max-w-sm">
            <button onClick={goHome} className="flex items-center gap-3" aria-label={`${siteConfig.name} — home`}>
              <span className="relative grid h-10 w-10 place-items-center rounded-lg border border-line/15 bg-surface/60 font-display text-sm font-semibold">
                {siteConfig.monogram}
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_10px_rgba(255,59,78,0.95)]" />
              </span>
              <span className="font-display text-lg tracking-tight text-paper">{siteConfig.name}</span>
            </button>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Full stack developer building considered products at the intersection of engineering and interface.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.15em] text-muted/85 sm:text-[9px] sm:tracking-[0.16em]">
              {siteConfig.degree}
              <br />
              {siteConfig.university}
            </p>
          </div>

          {/* Column 2: Compact Navigation Links */}
          <div className="self-start">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/65">
              Navigation
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1 sm:gap-x-10">
              {siteConfig.navigation.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToSection(item.id)}
                  className="group flex min-h-[34px] items-center gap-2.5 text-left font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-paper sm:text-[10px]"
                >
                  <span className="text-[9px] text-muted/50 tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{item.label}</span>
                  <ArrowUpRight className="hidden h-3 w-3 text-ember opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 sm:block" />
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Contact, Socials & Utility Actions */}
          <div className="flex flex-col items-start gap-4 lg:items-end lg:text-right">
            {siteConfig.availability.available ? (
              <span className="inline-flex items-center gap-2.5 rounded-full border border-ember/25 bg-ember/5 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ember">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="pulse-ember absolute inset-0 rounded-full" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-ember" />
                </span>
                Available for opportunities
              </span>
            ) : null}

            {siteConfig.email ? (
              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex items-center gap-2 text-sm text-paper/85 transition-colors hover:text-ember"
              >
                <span>{siteConfig.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ember transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : null}

            {socialLinks.length > 0 ? (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 lg:justify-end">
                {socialLinks.map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[32px] items-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ember sm:text-[9.5px]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}

            {siteConfig.resume ? (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-line/10 pt-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted lg:justify-end">
                <a
                  href={siteConfig.resume}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="View résumé (PDF opens in new tab)"
                  className="inline-flex min-h-[32px] items-center uppercase text-muted transition-colors hover:text-paper"
                >
                  View résumé
                </a>
                <a
                  href={siteConfig.resume}
                  download="Sanjeet_Chauhan_Resume.pdf"
                  aria-label="Download résumé (PDF)"
                  className="inline-flex min-h-[32px] items-center gap-1.5 uppercase text-muted transition-colors hover:text-ember"
                >
                  <Download className="h-3 w-3 text-ember" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => sharePortfolio()}
                  aria-label="Share portfolio"
                  className="inline-flex min-h-[32px] items-center gap-1.5 uppercase tracking-[0.14em] text-muted transition-colors hover:text-ember"
                >
                  <Share2 className="h-3 w-3 text-ember" />
                  <span>Share</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyShareText()
                    if (ok) {
                      setCopiedLink(true)
                      if (copyLinkTimerRef.current !== null) {
                        window.clearTimeout(copyLinkTimerRef.current)
                      }
                      copyLinkTimerRef.current = window.setTimeout(() => {
                        setCopiedLink(false)
                        copyLinkTimerRef.current = null
                      }, 2000)
                    }
                  }}
                  aria-label="Copy portfolio link"
                  className="inline-flex min-h-[32px] items-center gap-1.5 uppercase tracking-[0.14em] text-muted transition-colors hover:text-ember"
                >
                  {copiedLink ? <Check className="h-3 w-3 text-ember" /> : <Copy className="h-3 w-3 text-ember" />}
                  <span>{copiedLink ? 'Copied!' : 'Copy link'}</span>
                </button>
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => scrollToTop()}
              className="group mt-1 inline-flex min-h-[40px] items-center gap-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper/80 transition-colors hover:text-ember"
            >
              <span>Back to top</span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-line/15 transition-colors group-hover:border-ember/50">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line/10 pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:text-[9px] sm:tracking-[0.16em]">
          <span>
            © {year} {siteConfig.name}. All rights reserved.
          </span>
          <span className="hidden sm:block">Designed &amp; engineered with intent</span>
          <span>React · TypeScript · GSAP</span>
        </div>
      </div>
    </footer>
  )
}
