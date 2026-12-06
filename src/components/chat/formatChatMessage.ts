export type ChatInlineToken =
  | { type: 'text'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'italic'; text: string }
  | { type: 'code'; text: string }
  | { type: 'link'; text: string; href: string; bold?: boolean }

export type ChatBlock =
  | { type: 'heading'; tokens: ChatInlineToken[] }
  | { type: 'paragraph'; tokens: ChatInlineToken[] }
  | { type: 'list'; items: ChatInlineToken[][] }
  | { type: 'divider' }

function isSafeUrl(rawHref: string): boolean {
  const trimmed = rawHref.trim()
  if (/^https?:\/\//i.test(trimmed)) return true
  if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(trimmed)) return true
  if (/^\/[A-Za-z0-9\-._~/?#[\]@!$&'()*+,;=%]*$/.test(trimmed)) return true
  return false
}

export function parseInlineTokens(input: string): ChatInlineToken[] {
  const tokens: ChatInlineToken[] = []
  const pattern =
    /\*\*\[([^\]]+)\]\(([^)\s]+)\)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*\n]+)\*|((?:https?:\/\/|mailto:)[^\s<>()]+)/g

  let cursor = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > cursor) {
      tokens.push({ type: 'text', text: input.slice(cursor, match.index) })
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      const label = match[1]
      const href = match[2].trim()
      if (isSafeUrl(href)) {
        tokens.push({ type: 'link', text: label, href, bold: true })
      } else {
        tokens.push({ type: 'bold', text: label })
      }
    } else if (match[3] !== undefined && match[4] !== undefined) {
      const label = match[3]
      const href = match[4].trim()
      if (isSafeUrl(href)) {
        tokens.push({ type: 'link', text: label, href })
      } else {
        tokens.push({ type: 'text', text: label })
      }
    } else if (match[5] !== undefined) {
      tokens.push({ type: 'bold', text: match[5] })
    } else if (match[6] !== undefined) {
      tokens.push({ type: 'code', text: match[6] })
    } else if (match[7] !== undefined) {
      tokens.push({ type: 'italic', text: match[7] })
    } else if (match[8] !== undefined) {
      const rawUrl = match[8]
      const cleanUrl = rawUrl.replace(/[.,;:!?)]+$/, '')
      const trailing = rawUrl.slice(cleanUrl.length)
      if (cleanUrl && isSafeUrl(cleanUrl)) {
        tokens.push({ type: 'link', text: cleanUrl, href: cleanUrl })
        if (trailing) tokens.push({ type: 'text', text: trailing })
      } else {
        tokens.push({ type: 'text', text: rawUrl })
      }
    }

    cursor = match.index + match[0].length
  }

  if (cursor < input.length) {
    tokens.push({ type: 'text', text: input.slice(cursor) })
  }

  return tokens.length > 0 ? tokens : [{ type: 'text', text: input }]
}

export function parseChatBlocks(rawText: string): ChatBlock[] {
  const normalized = rawText.replace(/\r\n/g, '\n').trim()
  if (!normalized) return []

  const lines = normalized.split('\n')
  const blocks: ChatBlock[] = []
  let paragraphLines: string[] = []
  let listItems: ChatInlineToken[][] = []

  const flushParagraph = () => {
    if (paragraphLines.length === 0) return
    const text = paragraphLines.join(' ').replace(/\s+/g, ' ').trim()
    if (text) {
      blocks.push({ type: 'paragraph', tokens: parseInlineTokens(text) })
    }
    paragraphLines = []
  }

  const flushList = () => {
    if (listItems.length === 0) return
    blocks.push({ type: 'list', items: listItems })
    listItems = []
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) {
      flushParagraph()
      flushList()
      continue
    }

    if (/^[-*_]{3,}$/.test(line)) {
      flushParagraph()
      flushList()
      blocks.push({ type: 'divider' })
      continue
    }

    const headingMatch = line.match(/^#{1,4}\s+(.*)$/)
    if (headingMatch) {
      flushParagraph()
      flushList()
      blocks.push({ type: 'heading', tokens: parseInlineTokens(headingMatch[1].trim()) })
      continue
    }

    const bulletMatch = line.match(/^(?:[-*•]|\d+\.)\s+(.*)$/)
    if (bulletMatch) {
      flushParagraph()
      listItems.push(parseInlineTokens(bulletMatch[1].trim()))
      continue
    }

    flushList()
    paragraphLines.push(line)
  }

  flushParagraph()
  flushList()

  return blocks
}
