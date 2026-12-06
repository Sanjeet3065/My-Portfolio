import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  Check,
  Copy,
  MessageSquareText,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { siteConfig } from '../../config/site'
import { useAppReady } from '../../context/AppReadyContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { parseChatBlocks, type ChatInlineToken } from './formatChatMessage'

interface ChatEntry {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const STARTER_PROMPTS = [
  'Who is Sanjeet Chauhan?',
  'Tell me about his projects',
  'Skills, Java & DSA stats',
  'Internship & contact details',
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
            className="rounded border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11.5px] text-signal"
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
    return <p className="text-[13px] leading-relaxed text-paper/90">{content}</p>
  }

  return (
    <div className="space-y-2 text-[13px] leading-relaxed text-paper/90">
      {blocks.map((block, blockIdx) => {
        if (block.type === 'divider') {
          return <hr key={blockIdx} className="my-1.5 border-white/[0.08]" />
        }

        if (block.type === 'heading') {
          return (
            <h4 key={blockIdx} className="pt-0.5 font-display text-[13.5px] font-semibold text-white">
              {renderTokens(block.tokens)}
            </h4>
          )
        }

        if (block.type === 'list') {
          return (
            <ul key={blockIdx} className="space-y-1.5 pl-1">
              {block.items.map((itemTokens, itemIdx) => (
                <li key={itemIdx} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ember/80"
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

  const scrollToBottom = useCallback(() => {
    const el = scrollAreaRef.current
    if (!el) return
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [reduced])

  useEffect(() => {
    if (open) {
      scrollToBottom()
    }
  }, [messages, isLoading, errorMsg, open, scrollToBottom])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => {
      textareaRef.current?.focus()
    }, 80)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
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
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600)
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  }

  if (!ready) return null

  return (
    <>
      {open ? (
        <section
          id="sanjeet-ai-dialog"
          role="dialog"
          aria-modal="false"
          aria-label="Sanjeet AI Assistant"
          className="fixed inset-x-3 bottom-3 z-[80] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[410px] sm:max-w-[calc(100vw-3rem)]"
        >
          <div className="rounded-2xl bg-gradient-to-br from-white/[0.18] via-white/[0.06] to-ember/35 p-px shadow-[0_28px_80px_-24px_rgba(0,0,0,0.95),0_0_50px_-20px_rgba(255,59,78,0.35)]">
            <div className="relative flex h-[min(560px,calc(100dvh-5.5rem))] sm:h-[min(600px,calc(100dvh-6.5rem))] flex-col overflow-hidden rounded-[15px] bg-[#0B0D13]/95 backdrop-blur-2xl">
              {/* Ambient Corner Glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(255,59,78,0.14),transparent_52%),radial-gradient(ellipse_at_100%_100%,rgba(56,189,248,0.08),transparent_55%)]"
              />

              {/* Header */}
              <header className="relative flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-ember/35 bg-gradient-to-br from-ember/20 via-ember/[0.08] to-accent/15 shadow-[0_0_20px_-6px_rgba(255,59,78,0.65)]">
                    <Sparkles className="h-4 w-4 text-ember" />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0B0D13] bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="truncate font-display text-sm font-semibold tracking-tight text-paper">
                        {siteConfig.firstName} AI
                      </h2>
                      <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-emerald-400">
                        Online
                      </span>
                    </div>
                    <p className="truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                      Gemini Powered · Ask Anything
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
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-muted transition-colors hover:border-ember/40 hover:bg-ember/10 hover:text-paper"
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
                    className="grid h-8 w-8 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-muted transition-colors hover:border-ember/40 hover:bg-ember/10 hover:text-ember"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </header>

              {/* Scrollable Messages Area */}
              <div
                ref={scrollAreaRef}
                data-lenis-prevent
                onWheel={(event) => event.stopPropagation()}
                className="relative flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-4 py-4"
              >
                {/* Welcome Greeting */}
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] font-display text-[10px] font-semibold text-paper">
                    {siteConfig.monogram}
                  </span>
                  <div className="max-w-[86%] rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.035] px-3.5 py-2.5">
                    <p className="text-[13px] leading-relaxed text-paper/90">
                      Hi! I&apos;m <strong className="font-semibold text-white">{siteConfig.firstName}&apos;s AI Assistant</strong>.
                      Ask me about {siteConfig.firstName}&apos;s projects, Java &amp; DSA skills, internship, achievements, or anything else in tech &amp; beyond!
                    </p>
                  </div>
                </div>

                {/* Quick Starter Chips when chat is empty */}
                {messages.length === 0 ? (
                  <div className="pl-9">
                    <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/80">
                      Quick Prompts
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {STARTER_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => void handleSend(prompt)}
                          className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-left font-mono text-[10px] tracking-wide text-paper/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-ember/45 hover:bg-ember/10 hover:text-white"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Conversation Thread */}
                {messages.map((entry) => {
                  const isUser = entry.role === 'user'
                  return (
                    <div
                      key={entry.id}
                      className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isUser ? (
                        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-ember/25 bg-ember/10 font-display text-[10px] font-semibold text-ember">
                          {siteConfig.monogram}
                        </span>
                      ) : null}

                      <div
                        className={`group relative max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                          isUser
                            ? 'rounded-tr-sm border border-ember/35 bg-gradient-to-br from-ember/20 to-ember/[0.1] text-paper'
                            : 'rounded-tl-sm border border-white/[0.08] bg-white/[0.035] text-paper/90'
                        }`}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap break-words text-[13px] leading-relaxed text-paper">
                            {entry.content}
                          </p>
                        ) : (
                          <>
                            <FormattedAssistantText content={entry.content} />
                            <div className="mt-2 flex justify-end border-t border-white/[0.05] pt-1.5">
                              <button
                                type="button"
                                onClick={() => void handleCopyMessage(entry.id, entry.content)}
                                aria-label="Copy reply"
                                className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted/70 transition-colors hover:text-paper"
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

                {/* Typing Indicator */}
                {isLoading ? (
                  <div className="flex items-start gap-2.5" aria-live="polite">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-ember/25 bg-ember/10 font-display text-[10px] font-semibold text-ember">
                      {siteConfig.monogram}
                    </span>
                    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.035] px-4 py-3">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ember [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-signal [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" />
                    </div>
                  </div>
                ) : null}

                {/* Error Banner */}
                {errorMsg ? (
                  <div className="flex items-start justify-between gap-3 rounded-xl border border-ember/40 bg-ember/[0.1] px-3.5 py-2.5 text-xs text-paper">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" />
                      <span className="leading-relaxed">{errorMsg}</span>
                    </div>
                    {messages[messages.length - 1]?.role === 'user' ? (
                      <button
                        type="button"
                        onClick={handleRetry}
                        className="shrink-0 rounded-md border border-ember/40 bg-ember/20 px-2 py-1 font-mono text-[9.5px] uppercase tracking-wider text-paper transition-colors hover:bg-ember/35"
                      >
                        Retry
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>

              {/* Input Form */}
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  void handleSend()
                }}
                className="relative border-t border-white/[0.08] bg-ink/70 px-3.5 py-3 backdrop-blur-xl"
              >
                <div className="flex items-end gap-2 rounded-xl border border-white/[0.1] bg-[#0F121A]/90 px-3 py-2 transition-colors focus-within:border-ember/60 focus-within:ring-1 focus-within:ring-ember/35">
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
                    className="max-h-24 flex-1 resize-none bg-transparent font-body text-[13px] leading-relaxed text-paper placeholder:text-muted/50 focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    aria-label="Send message"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ember text-white transition-all duration-200 hover:bg-ember/90 hover:shadow-[0_0_20px_rgba(255,59,78,0.55)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between px-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted/70">
                  <span>Enter to send · Shift+Enter newline</span>
                  {input.length > 1100 ? (
                    <span className={input.length > 1400 ? 'text-ember' : ''}>
                      {input.length}/{MAX_INPUT_LENGTH}
                    </span>
                  ) : (
                    <span>Gemini AI</span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      ) : null}

      {/* Floating Bottom-Right Launcher Button */}
      {!open ? (
        <div className="fixed bottom-4 right-4 z-[80] sm:bottom-6 sm:right-6">
          <button
            ref={launcherRef}
            type="button"
            onClick={() => setOpen(true)}
            data-cursor-label="Chat"
            aria-label="Open Sanjeet AI Assistant"
            aria-expanded={open}
            aria-controls="sanjeet-ai-dialog"
            className="group relative rounded-full bg-gradient-to-br from-ember/65 via-white/20 to-signal/55 p-px shadow-[0_14px_40px_-10px_rgba(255,59,78,0.48),0_10px_30px_-12px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_-8px_rgba(255,59,78,0.65)]"
          >
            <span className="flex items-center gap-2.5 rounded-full bg-[#0B0D13]/95 py-2.5 pl-3 pr-4 backdrop-blur-xl sm:py-2.5 sm:pl-3 sm:pr-4">
              <span className="relative grid h-8 w-8 place-items-center rounded-full border border-ember/35 bg-ember/15 text-ember transition-transform duration-300 group-hover:scale-105">
                <MessageSquareText className="h-4 w-4" />
                <span className="pulse-ember absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.95)]" />
              </span>
              <span className="flex flex-col items-start text-left">
                <span className="font-display text-xs font-semibold tracking-tight text-paper transition-colors group-hover:text-white sm:text-[13px]">
                  Ask {siteConfig.firstName} AI
                </span>
                <span className="hidden font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted sm:block">
                  Gemini Assistant
                </span>
              </span>
            </span>
          </button>
        </div>
      ) : null}
    </>
  )
}
