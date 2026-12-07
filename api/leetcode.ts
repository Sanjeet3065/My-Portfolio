/**
 * Vercel Serverless Function entry point: /api/leetcode
 */
import { handleLeetCodeRequest } from '../src/server/leetcodeHandler.js'
import type { ApiRequest, ApiResponse } from '../src/server/httpTypes.js'

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const username =
    typeof req.query?.username === 'string' ? req.query.username : undefined

  try {
    const result = await handleLeetCodeRequest(username)
    res.setHeader('Cache-Control', result.cacheControl)
    return res.status(result.status).json(result.body)
  } catch (error) {
    console.error('LeetCode endpoint error:', error)
    return res.status(500).json({ error: 'Failed to load LeetCode stats.' })
  }
}
