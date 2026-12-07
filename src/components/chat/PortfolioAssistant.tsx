import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  Check,
  Code2,
  Copy,
  Mail,
  Rocket,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { siteConfig } from '../../config/site'
import { useAppReady } from '../../context/AppReadyContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Magnetic } from '../ui/Magnetic'
import { hasBlockingModalOpen } from '../../lib/overlay'
import { parseChatBlocks, type ChatInlineToken } from './formatChatMessage'

interface ChatEntry {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const STARTER_CARDS = [
  {
    label: 'About Sanjeet',
    hint: 'Bio, SRMU & 8.40 CGPA',
    prompt: 'Who is Sanjeet Chauhan?',
    icon: User,
    accentClass: 'hover:border-ember/40',
    iconClass: 'border-ember/30 bg-ember/10 text-ember',
    barClass: 'from-ember/75 via-ember/25 to-transparent',
  },
  {
    label: 'Shipped Projects',
    hint: '5 live full-stack apps',
    prompt: 'Tell me about his projects',
    icon: Rocket,
    accentClass: 'hover:border-signal/40',
    iconClass: 'border-signal/30 bg-signal/10 text-signal',
    barClass: 'from-signal/75 via-signal/25 to-transparent',
  },
  {
    label: 'Java, DSA & Stack',
    hint: 'MERN, LeetCode & wins',
    prompt: 'Skills, Java & DSA stats',
    icon: Code2,
    accentClass: 'hover:border-accent/40',
    iconClass: 'border-accent/30 bg-accent/10 text-accent',
    barClass: 'from-accent/75 via-accent/25 to-transparent',
  },
  {
    label: 'Internship & Hire',
    hint: 'Coding Blocks · Hire',
    prompt: 'Internship & contact details',
    icon: Mail,
    accentClass: 'hover:border-emerald-400/40',
    iconClass: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-400',
    barClass: 'from-emerald-400/75 via-emerald-400/25 to-transparent',
  },
] as const

const MAX_INPUT_LENGTH = 1500
const MAX_HISTORY_TURNS = 20

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

function renderTokens(tokens: ChatInlineToken[]) {
  return tokens.map((token, idx) => {
    switch (token.type) {
      case 'bold':
        return (
          <strong key={idx} className="font-semibold text-white">
            {token.text}
          </strong>
        )
      case 'italic':
        return (
          <em key={idx} className="italic text-paper/80">
            {token.text}
          </em>
        )
      case 'code':
        return (
          <code
            key={idx}
            className="rounded-md border border-white/10 bg-white/[0.07] px-1.5 py-0.5 font-mono text-[11.5px] text-signal"
          >
            {token.text}
          </code>
        )
      case 'link': {
        const isExternal = /^https?:\/\//i.test(token.href)
        return (
          <a
            key={idx}
            href={token.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noreferrer noopener' : undefined}
            className={`${
              token.bold ? 'font-semibold' : 'font-medium'
            } text-signal underline decoration-signal/40 underline-offset-2 transition-colors hover:text-ember hover:decoration-ember`}
          >
            {token.text}
          </a>
        )
      }
      default:
        return <span key={idx}>{token.text}</span>
    }
  })
}

function FormattedAssistantText({ content }: { content: string }) {
  const blocks = parseChatBlocks(content)
  if (blocks.length === 0) {
    return <p className="text-[13.5px] leading-relaxed text-paper/90">{content}</p>
  }

  return (
    <div className="space-y-2.5 text-[13.5px] leading-relaxed text-paper/90">
      {blocks.map((block, blockIdx) => {
        if (block.type === 'divider') {
          return <hr key={blockIdx} className="my-2 border-white/[0.08]" />
        }

        if (block.type === 'heading') {
          return (
            <h4 key={blockIdx} className="pt-0.5 font-display text-[14px] font-semibold tracking-tight text-white">
              {renderTokens(block.tokens)}
            </h4>
          )
        }

        if (block.type === 'list') {
          return (
            <ul key={blockIdx} className="space-y-1.5 pl-0.5">
              {block.items.map((itemTokens, itemIdx) => (
                <li key={itemIdx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-ember shadow-[0_0_8px_rgba(255,59,78,0.8)]"
                  />
                  <span className="min-w-0 flex-1">{renderTokens(itemTokens)}</span>
                </li>
              ))}
            </ul>
          )
        }

        return <p key={blockIdx}>{renderTokens(block.tokens)}</p>
      })}
    </div>
  )
}

export function PortfolioAssistant() {
  const ready = useAppReady()
  const reduced = useReducedMotion()

  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatEntry[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const launcherRef = useRef<HTMLButtonElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      abortRef.current?.abort()
    }
  }, [])

  const scrollToBottom = useCallback(() => {
    const el = scrollAreaRef.current
    if (!el) return
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [reduced])

  useEffect(() => {
    if (!open) return
    const el = scrollAreaRef.current
    if (!el) return
    if (messages.length === 0 && !isLoading && !errorMsg) {
      el.scrollTop = 0
      return
    }
    scrollToBottom()
  }, [messages, isLoading, errorMsg, open, scrollToBottom])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => {
      textareaRef.current?.focus()
    }, 80)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (hasBlockingModalOpen()) return
        setOpen(false)
        launcherRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    return () => {
      abortRef.current?.abort()
    }
  }, [])

  const adjustTextareaHeight = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`
  }

  const sendConversation = async (nextMessages: ChatEntry[]) => {
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setIsLoading(true)
    setErrorMsg(null)

    const payloadMessages = nextMessages
      .slice(-MAX_HISTORY_TURNS)
      .map(({ role, content }) => ({ role, content }))

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payloadMessages }),
        signal: controller.signal,
      })

      const raw = await response.text()
      let data: { reply?: string; error?: string } = {}
      if (raw) {
        try {
          data = JSON.parse(raw) as { reply?: string; error?: string }
        } catch {
          data = {}
        }
      }

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || `Unable to reach Sanjeet AI right now (status ${response.status}).`,
        )
      }

      setMessages((prev) => [
        ...prev,
        { id: createId(), role: 'assistant', content: data.reply! },
      ])
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Connection interrupted. Please try sending your message again.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleSend = async (rawText?: string) => {
    const text = (rawText ?? input).trim()
    if (!text || isLoading) return

    const userEntry: ChatEntry = {
      id: createId(),
      role: 'user',
      content: text.slice(0, MAX_INPUT_LENGTH),
    }

    const updated = [...messages, userEntry]
    setMessages(updated)
    if (!rawText) {
      setInput('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }

    await sendConversation(updated)
  }

  const handleRetry = () => {
    if (isLoading || messages.length === 0) return
    const last = messages[messages.length - 1]
    if (last.role !== 'user') return
    void sendConversation(messages)
  }

  const handleReset = () => {
    abortRef.current?.abort()
    setIsLoading(false)
    setErrorMsg(null)
    setMessages([])
    setInput('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.focus()
    }
  }

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr))
        copyTimerRef.current = null
      }, 1600)
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  }

  if (!ready) return null

  return (
    <div id="portfolio-assistant">
      {open ? (
        <section
          id="sanjeet-ai-dialog"
          role="dialog"
          aria-modal="false"
          aria-label="Sanjeet AI Assistant"
          className="chat-panel-in fixed inset-x-3 bottom-3 z-[80] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[420px] sm:max-w-[calc(100vw-3rem)]"
        >
          {/* Outer Specular Gradient Border */}
          <div className="rounded-3xl bg-gradient-to-br from-white/[0.22] via-white/[0.08] to-ember/45 p-px shadow-[0_32px_90px_-24px_rgba(0,0,0,0.98),0_0_60px_-20px_rgba(255,59,78,0.38)]">
            <div className="relative flex h-[min(590px,calc(100dvh-5.5rem))] sm:h-[min(620px,calc(100dvh-6.5rem))] flex-col overflow-hidden rounded-[23px] bg-[#0A0C12]">
              {/* Top Specular Edge Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px rounded-full bg-gradient-to-r from-transparent via-white/35 to-transparent"
              />

              {/* Ambient Radial Corner Glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(255,59,78,0.14),transparent_50%),radial-gradient(ellipse_at_100%_100%,rgba(56,189,248,0.09),transparent_55%),radial-gradient(circle_at_85%_15%,rgba(139,92,246,0.08),transparent_42%)]"
              />

              {/* Red-Purple Jelly Glass Header */}
              <header
                className="relative z-10 flex items-center justify-between gap-3 border-b border-white/[0.09] px-4 py-3.5"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(14, 15, 24, 0.9) 0%, rgba(71, 23, 37, 0.32) 45%, rgba(56, 32, 68, 0.28) 78%, rgba(14, 15, 24, 0.92) 100%)',
                }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  {/* Circular Orbital AI Avatar */}
                  <div className="relative h-10 w-10 shrink-0 rounded-full p-[1.5px] shadow-[0_0_22px_-4px_rgba(255,59,78,0.65)]">
                    <span aria-hidden="true" className="chat-orb-ring absolute inset-0 rounded-full opacity-90" />
                    <span className="relative grid h-full w-full place-items-center rounded-full bg-[#0B0D13]/95">
                      <Sparkles className="h-4 w-4 text-ember" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 -right-0.5 z-10 flex h-3 w-3 items-center justify-center rounded-full bg-[#0B0D13]"
                    >
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.95)]" />
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="truncate font-display text-[15px] font-semibold tracking-tight text-white">
                        {siteConfig.firstName} AI
                      </h2>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-emerald-400">
                        <span className="h-1 w-1 rounded-full bg-emerald-400" />
                        Online
                      </span>
                    </div>
                    <p className="truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                      Ask Anything
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {messages.length > 0 ? (
                    <button
                      type="button"
                      onClick={handleReset}
                      title="Start new conversation"
                      aria-label="Start new conversation"
                      className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] text-muted transition-all duration-200 hover:border-ember/45 hover:bg-ember/15 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false)
                      launcherRef.current?.focus()
                    }}
                    title="Close (Esc)"
                    aria-label="Close AI assistant"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.1] bg-white/[0.04] text-muted transition-all duration-200 hover:border-ember/45 hover:bg-ember/15 hover:text-ember"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </header>

              {/* Scrollable Messages Pane */}
              <div
                ref={scrollAreaRef}
                data-lenis-prevent
                onWheel={(event) => event.stopPropagation()}
                className="chat-scrollbar relative flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4"
              >
                {messages.length === 0 ? (
                  <div className="space-y-4">
                    {/* Polished Intro Card */}
                    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-ember/[0.07] p-4 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.85)]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-ember/70 via-accent/40 to-transparent"
                      />
                      <div className="flex items-start gap-3">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ember/30 bg-ember/15 font-display text-[11px] font-semibold text-ember shadow-[0_0_16px_-4px_rgba(255,59,78,0.6)]">
                          {siteConfig.monogram}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold tracking-tight text-white">
                            Hey! I&apos;m {siteConfig.firstName}&apos;s AI Assistant
                          </p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-paper/75">
                            Ask me anything about {siteConfig.firstName}&apos;s projects, Java &amp; DSA journey, Coding Blocks internship, achievements — or any general question!
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 2x2 Interactive Quick Prompt Cards */}
                    <div>
                      <p className="mb-2.5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/85">
                        <span className="h-px w-4 bg-ember/70" />
                        <span>Suggested Topics</span>
                      </p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {STARTER_CARDS.map((card) => {
                          const CardIcon = card.icon
                          return (
                            <button
                              key={card.label}
                              type="button"
                              onClick={() => void handleSend(card.prompt)}
                              className={`group relative overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.05] ${card.accentClass}`}
                            >
                              <span
                                aria-hidden="true"
                                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-60 transition-opacity group-hover:opacity-100 ${card.barClass}`}
                              />
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-transform duration-200 group-hover:scale-105 ${card.iconClass}`}
                                >
                                  <CardIcon className="h-3.5 w-3.5" />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate font-display text-xs font-semibold text-paper group-hover:text-white">
                                    {card.label}
                                  </p>
                                  <p className="truncate font-mono text-[9.5px] text-muted">
                                    {card.hint}
                                  </p>
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center pb-1">
                    <span className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted/80">
                      Conversation with {siteConfig.firstName} AI
                    </span>
                  </div>
                )}

                {/* Conversation Messages */}
                {messages.map((entry) => {
                  const isUser = entry.role === 'user'
                  return (
                    <div
                      key={entry.id}
                      className={`chat-msg-in flex items-end gap-2.5 ${
                        isUser ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {!isUser ? (
                        <span className="mb-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ember/30 bg-ember/15 font-display text-[10px] font-semibold text-ember shadow-[0_0_14px_-4px_rgba(255,59,78,0.5)]">
                          {siteConfig.monogram}
                        </span>
                      ) : null}

                      <div
                        className={`group relative max-w-[85%] rounded-2xl px-4 py-3 ${
                          isUser
                            ? 'rounded-br-sm border border-ember/35 bg-gradient-to-br from-ember/25 via-ember/15 to-accent/15 text-white shadow-[0_8px_24px_-12px_rgba(255,59,78,0.45)]'
                            : 'rounded-bl-sm border border-white/[0.08] bg-[#11141D]/90 text-paper/90 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.8)]'
                        }`}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap break-words text-[13.5px] leading-relaxed text-white">
                            {entry.content}
                          </p>
                        ) : (
                          <>
                            <FormattedAssistantText content={entry.content} />
                            <div className="mt-2.5 flex items-center justify-between border-t border-white/[0.06] pt-1.5">
                              <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted/55">
                                {siteConfig.firstName} AI
                              </span>
                              <button
                                type="button"
                                onClick={() => void handleCopyMessage(entry.id, entry.content)}
                                aria-label="Copy reply"
                                className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted/75 transition-colors hover:bg-white/[0.06] hover:text-white"
                              >
                                {copiedId === entry.id ? (
                                  <>
                                    <Check className="h-2.5 w-2.5 text-emerald-400" />
                                    <span className="text-emerald-400">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-2.5 w-2.5" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )
                })}

                {/* Thinking Indicator */}
                {isLoading ? (
                  <div className="chat-msg-in flex items-end gap-2.5" aria-live="polite">
                    <span className="mb-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ember/30 bg-ember/15 font-display text-[10px] font-semibold text-ember">
                      {siteConfig.monogram}
                    </span>
                    <div className="inline-flex items-center gap-2.5 rounded-2xl rounded-bl-sm border border-white/[0.08] bg-[#11141D]/90 px-4 py-3">
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ember [animation-delay:-0.3s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-signal [animation-delay:-0.15s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" />
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        Thinking
                      </span>
                    </div>
                  </div>
                ) : null}

                {/* Error Card */}
                {errorMsg ? (
                  <div className="chat-msg-in flex items-start justify-between gap-3 rounded-2xl border border-ember/40 bg-ember/[0.1] px-3.5 py-3 text-xs text-paper">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" />
                      <span className="leading-relaxed">{errorMsg}</span>
                    </div>
                    {messages[messages.length - 1]?.role === 'user' ? (
                      <button
                        type="button"
                        onClick={handleRetry}
                        className="shrink-0 rounded-full border border-ember/45 bg-ember/20 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-white transition-colors hover:bg-ember/35"
                      >
                        Retry
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>

              {/* Floating Input Composer Dock */}
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  void handleSend()
                }}
                className="relative z-10 border-t border-white/[0.08] bg-[#08090D]/85 px-3.5 pb-3 pt-2.5 backdrop-blur-xl"
              >
                <div className="flex items-end gap-2 rounded-2xl border border-white/[0.12] bg-[#11141D]/95 py-2 pl-3.5 pr-2 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-200 focus-within:border-ember/60 focus-within:shadow-[0_0_24px_-6px_rgba(255,59,78,0.4)]">
                  <textarea
                    id="sanjeet-ai-input"
                    name="message"
                    ref={textareaRef}
                    rows={1}
                    maxLength={MAX_INPUT_LENGTH}
                    value={input}
                    onChange={(event) => {
                      setInput(event.target.value)
                      adjustTextareaHeight()
                    }}
                    onKeyDown={(event) => {
                      if (
                        event.key === 'Enter' &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                      ) {
                        event.preventDefault()
                        void handleSend()
                      }
                    }}
                    placeholder="Ask about Sanjeet or anything else..."
                    disabled={isLoading}
                    aria-label="Message Sanjeet AI"
                    className="max-h-24 flex-1 resize-none bg-transparent py-1 font-body text-[13.5px] leading-relaxed text-paper placeholder:text-muted/50 focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    aria-label="Send message"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-ember to-[#e11d48] text-white shadow-[0_4px_16px_rgba(255,59,78,0.45)] transition-all duration-200 hover:scale-105 hover:shadow-[0_6px_22px_rgba(255,59,78,0.65)] disabled:scale-100 disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none"
                  >
                    <Send className="h-3.5 w-3.5 translate-x-[0.5px]" />
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between px-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted/65">
                  <span>Enter to send · Shift+Enter newline</span>
                  {input.length > 1100 ? (
                    <span className={input.length > 1400 ? 'text-ember' : ''}>
                      {input.length}/{MAX_INPUT_LENGTH}
                    </span>
                  ) : (
                    <span>{siteConfig.firstName} AI</span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      ) : null}

      {/* Circular Floating Bottom-Right AI Orb Launcher */}
      {!open ? (
        <div className="fixed bottom-4 right-4 z-[80] sm:bottom-6 sm:right-6">
          <Magnetic strength={0.18}>
            <div className="group relative flex items-center">
              {/* Hover Tooltip Label (Desktop) */}
              <span
                aria-hidden="true"
                className="pointer-events-none mr-3 hidden items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.12] bg-[#0B0D13]/95 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper opacity-0 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.9)] backdrop-blur-xl translate-x-2 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100 sm:inline-flex"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(255,59,78,0.9)]" />
                Ask {siteConfig.firstName} AI
              </span>

              <button
                ref={launcherRef}
                type="button"
                onClick={() => setOpen(true)}
                data-cursor-label="Chat"
                aria-label="Open Sanjeet AI Assistant"
                aria-expanded={open}
                aria-controls="sanjeet-ai-dialog"
                className="relative grid h-14 w-14 place-items-center rounded-full sm:h-[60px] sm:w-[60px] focus:outline-none"
              >
                {/* Ambient Halo Glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(255,59,78,0.38),rgba(139,92,246,0.22)_58%,transparent_76%)] blur-lg opacity-75 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100"
                />

                {/* Rotating Specular Orbital Ring */}
                <span
                  aria-hidden="true"
                  className="chat-orb-ring pointer-events-none absolute inset-0 rounded-full opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Inner Obsidian Glass Sphere */}
                <span className="relative grid h-[calc(100%-3px)] w-[calc(100%-3px)] place-items-center overflow-hidden rounded-full bg-[#0B0D13] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)] transition-transform duration-300 group-hover:scale-[1.02]">
                  {/* Glass Specular Sheen */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.16),transparent_58%)]"
                  />

                  {/* Orbital Ring Accent SVG */}
                  <svg
                    viewBox="0 0 48 48"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)] opacity-45 transition-transform duration-500 group-hover:rotate-45 group-hover:opacity-80"
                  >
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="0.9"
                      strokeDasharray="18 12"
                    />
                  </svg>

                  {/* Center Sparkles Icon */}
                  <Sparkles className="relative z-10 h-5 w-5 text-ember drop-shadow-[0_0_10px_rgba(255,59,78,0.85)] transition-transform duration-300 group-hover:scale-110 sm:h-[22px] sm:w-[22px]" />
                </span>

                {/* Properly Anchored Online Status Dot */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0.5 top-0.5 z-20 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#08090D]"
                >
                  <span className="absolute h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400/75" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.95)]" />
                </span>
              </button>
            </div>
          </Magnetic>
        </div>
      ) : null}
    </div>
  )
}
