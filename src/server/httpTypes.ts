export interface ApiRequest {
  method?: string
  headers: Record<string, string | string[] | undefined>
  body?: unknown
  query?: Record<string, string | string[] | undefined>
  socket?: {
    remoteAddress?: string | undefined
  }
}

export interface ApiResponse {
  setHeader(name: string, value: string): void
  status(code: number): ApiResponse
  json(body: unknown): unknown
}

/** Extracts the client's originating IPv4/IPv6 address from proxy headers or socket info. */
export function extractClientIp(req: ApiRequest): string {
  const forwarded = req.headers?.['x-forwarded-for']
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded
  if (typeof first === 'string' && first.trim()) {
    return first.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || ''
}
