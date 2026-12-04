/**
 * Live LeetCode Profile Stats Handler
 * Fetches solved-problem counts directly from LeetCode's public GraphQL endpoint
 * with short-lived caching and resilient fallback handling.
 */

export interface LeetCodeStatsPayload {
  username: string
  totalSolved: number
  easySolved: number
  mediumSolved: number
  hardSolved: number
  ranking: number | null
  isLive: boolean
  fetchedAt: string
}

export interface LeetCodeHttpResult {
  status: number
  cacheControl: string
  body: LeetCodeStatsPayload
}

export const DEFAULT_LEETCODE_USERNAME = 'Sanjeet_1080'

const LIVE_CACHE_HEADER = 'public, max-age=30, s-maxage=60, stale-while-revalidate=180'

const FALLBACK_STATS: Omit<LeetCodeStatsPayload, 'username' | 'isLive' | 'fetchedAt'> = {
  totalSolved: 55,
  easySolved: 33,
  mediumSolved: 20,
  hardSolved: 2,
  ranking: 2658649,
}

const CACHE_TTL_MS = 60 * 1000 // 1 minute in-memory freshness window
const USERNAME_PATTERN = /^[A-Za-z0-9_-]{1,40}$/

const memoryCache = new Map<string, { expiresAt: number; data: LeetCodeStatsPayload }>()

interface LeetCodeSubmissionEntry {
  difficulty?: string
  count?: number
}

interface LeetCodeGraphQLResponse {
  data?: {
    matchedUser?: {
      username?: string
      profile?: {
        ranking?: number | null
      }
      submitStats?: {
        acSubmissionNum?: LeetCodeSubmissionEntry[]
      }
    } | null
  }
}

function getSolvedByDifficulty(entries: LeetCodeSubmissionEntry[], target: string): number {
  const match = entries.find((entry) => entry.difficulty?.toLowerCase() === target.toLowerCase())
  return typeof match?.count === 'number' && Number.isFinite(match.count) ? match.count : 0
}

export function sanitizeLeetCodeUsername(rawUsername?: string): string {
  if (rawUsername && USERNAME_PATTERN.test(rawUsername.trim())) {
    return rawUsername.trim()
  }
  return DEFAULT_LEETCODE_USERNAME
}

export async function handleLeetCodeRequest(rawUsername?: string): Promise<LeetCodeHttpResult> {
  const username = sanitizeLeetCodeUsername(rawUsername)
  const now = Date.now()
  const cached = memoryCache.get(username)

  if (cached && cached.expiresAt > now) {
    return {
      status: 200,
      cacheControl: LIVE_CACHE_HEADER,
      body: cached.data,
    }
  }

  try {
    const query = `
      query userProfile($username: String!) {
        matchedUser(username: $username) {
          username
          profile {
            ranking
          }
          submitStats: submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
            }
          }
        }
      }
    `

    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: `https://leetcode.com/u/${encodeURIComponent(username)}/`,
        Origin: 'https://leetcode.com',
        'User-Agent': 'Mozilla/5.0 (compatible; PortfolioSync/1.0)',
      },
      body: JSON.stringify({
        query,
        variables: { username },
      }),
      signal: AbortSignal.timeout(7000),
    })

    if (!response.ok) {
      throw new Error(`LeetCode GraphQL returned HTTP ${response.status}`)
    }

    const json = (await response.json()) as LeetCodeGraphQLResponse
    const user = json.data?.matchedUser
    const submissions = user?.submitStats?.acSubmissionNum

    if (!user || !Array.isArray(submissions)) {
      throw new Error('LeetCode profile payload missing matchedUser stats')
    }

    const easySolved = getSolvedByDifficulty(submissions, 'Easy')
    const mediumSolved = getSolvedByDifficulty(submissions, 'Medium')
    const hardSolved = getSolvedByDifficulty(submissions, 'Hard')
    const allCount = getSolvedByDifficulty(submissions, 'All')
    const totalSolved = allCount > 0 ? allCount : easySolved + mediumSolved + hardSolved

    const liveData: LeetCodeStatsPayload = {
      username: user.username || username,
      totalSolved,
      easySolved,
      mediumSolved,
      hardSolved,
      ranking: typeof user.profile?.ranking === 'number' ? user.profile.ranking : null,
      isLive: true,
      fetchedAt: new Date().toISOString(),
    }

    memoryCache.set(username, {
      expiresAt: now + CACHE_TTL_MS,
      data: liveData,
    })

    return {
      status: 200,
      cacheControl: LIVE_CACHE_HEADER,
      body: liveData,
    }
  } catch (error) {
    console.warn('Live LeetCode sync fallback triggered:', error instanceof Error ? error.message : error)

    if (cached) {
      return {
        status: 200,
        cacheControl: 'no-store',
        body: cached.data,
      }
    }

    return {
      status: 200,
      cacheControl: 'no-store',
      body: {
        username,
        ...FALLBACK_STATS,
        isLive: false,
        fetchedAt: new Date().toISOString(),
      },
    }
  }
}
