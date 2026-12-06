/**
 * Vercel Serverless Function entry point: /api/chat
 */
import { handleChatRequest } from '../src/server/chatHandler.js'

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const clientIp =
    (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    '127.0.0.1'

  let payload = req.body
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload || '{}')
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload.' })
    }
  }

  try {
    const result = await handleChatRequest(payload ?? {}, clientIp)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(result.status).json(result.body)
  } catch (error) {
    console.error('Chat endpoint error:', error)
    return res.status(500).json({ error: 'An unexpected server error occurred.' })
  }
}
