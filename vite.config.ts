import { defineConfig, loadEnv } from 'vite'
import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import { handleChatRequest } from './src/server/chatHandler'
import { handleContactRequest } from './src/server/contactHandler'
import { handleLeetCodeRequest } from './src/server/leetcodeHandler'

function handleJsonPost(
  req: IncomingMessage,
  res: ServerResponse,
  maxBytes: number,
  onPayload: (body: unknown, clientIp: string) => Promise<{ status: number; body: Record<string, unknown> }>,
) {
  let bodyStr = ''
  let ended = false
  req.on('data', (chunk) => {
    if (ended) return
    bodyStr += chunk
    if (bodyStr.length > maxBytes) {
      ended = true
      res.statusCode = 413
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'Payload Too Large' }))
      req.destroy()
    }
  })
  req.on('end', async () => {
    if (ended) return
    ended = true
    try {
      const body = JSON.parse(bodyStr || '{}')
      const clientIp = req.socket?.remoteAddress || '127.0.0.1'
      const result = await onPayload(body, clientIp)
      res.statusCode = result.status
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(result.body))
    } catch {
      res.statusCode = 400
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'Invalid JSON payload' }))
    }
  })
}

export default defineConfig(({ mode }) => {
  // Load environment variables from .env / .env.local
  const env = loadEnv(mode, process.cwd(), '')
  if (env.RESEND_API_KEY) process.env.RESEND_API_KEY = env.RESEND_API_KEY
  if (env.CONTACT_EMAIL_TO) process.env.CONTACT_EMAIL_TO = env.CONTACT_EMAIL_TO
  if (env.CONTACT_EMAIL_FROM) process.env.CONTACT_EMAIL_FROM = env.CONTACT_EMAIL_FROM
  if (env.GMAIL_USER) process.env.GMAIL_USER = env.GMAIL_USER
  if (env.GMAIL_APP_PASSWORD) process.env.GMAIL_APP_PASSWORD = env.GMAIL_APP_PASSWORD
  if (env.GEMINI_API_KEY) process.env.GEMINI_API_KEY = env.GEMINI_API_KEY
  if (env.GEMINI_MODEL) process.env.GEMINI_MODEL = env.GEMINI_MODEL

  return {
    root: __dirname,
    plugins: [
      react(),
      {
        name: 'contact-api-dev-middleware',
        configureServer(server) {
          server.middlewares.use((_req, res, next) => {
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0')
            res.setHeader('Pragma', 'no-cache')
            res.setHeader('Expires', '0')
            next()
          })

          server.middlewares.use(async (req, res, next) => {
            if (req.url?.startsWith('/api/leetcode') && req.method === 'GET') {
              try {
                const url = new URL(req.url, 'http://localhost')
                const username = url.searchParams.get('username') ?? undefined
                const result = await handleLeetCodeRequest(username)
                res.statusCode = result.status
                res.setHeader('Content-Type', 'application/json')
                res.setHeader('Cache-Control', result.cacheControl)
                res.end(JSON.stringify(result.body))
              } catch {
                res.statusCode = 500
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: 'Failed to load LeetCode stats.' }))
              }
              return
            }

            if (req.url === '/api/contact' && req.method === 'POST') {
              handleJsonPost(req, res, 50000, (body, clientIp) =>
                handleContactRequest(body as Record<string, unknown>, clientIp),
              )
              return
            }

            if (req.url === '/api/chat' && req.method === 'POST') {
              handleJsonPost(req, res, 65536, (body, clientIp) => handleChatRequest(body, clientIp))
              return
            }
            next()
          })
        },
      },
    ],
    server: {
      host: true,
      port: 5173,
      cors: true,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    },
    build: {
      target: 'es2020',
      chunkSizeWarningLimit: 1200,
    },
  }
})
