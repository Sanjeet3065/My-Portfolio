import { useEffect, useState } from 'react'
import { siteConfig } from '../config/site'

export interface LeetCodeStats {
  username: string
  totalSolved: number
  easySolved: number
  mediumSolved: number
  hardSolved: number
  ranking: number | null
  isLive: boolean
  fetchedAt: string
}

const DEFAULT_STATS: LeetCodeStats = {
  username: siteConfig.leetcodeUsername,
  totalSolved: Number.parseInt(siteConfig.leetcodeCount, 10) || 55,
  easySolved: 33,
  mediumSolved: 20,
  hardSolved: 2,
  ranking: 2658649,
  isLive: false,
  fetchedAt: '',
}

const CLIENT_REFRESH_INTERVAL_MS = 60 * 1000
const SESSION_STORAGE_KEY = 'portfolio_leetcode_stats_v1'

let latestStats: LeetCodeStats = readInitialStats()
let lastFetchTimestamp = 0
let inFlightRequest: Promise<LeetCodeStats> | null = null
const listeners = new Set<(stats: LeetCodeStats) => void>()

function readInitialStats(): LeetCodeStats {
  if (typeof window === 'undefined') return DEFAULT_STATS
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return DEFAULT_STATS
    const parsed = JSON.parse(raw) as Partial<LeetCodeStats>
    if (
      typeof parsed.totalSolved === 'number' &&
      Number.isFinite(parsed.totalSolved) &&
      parsed.totalSolved > 0
    ) {
      return {
        username: parsed.username || DEFAULT_STATS.username,
        totalSolved: parsed.totalSolved,
        easySolved: parsed.easySolved ?? DEFAULT_STATS.easySolved,
        mediumSolved: parsed.mediumSolved ?? DEFAULT_STATS.mediumSolved,
        hardSolved: parsed.hardSolved ?? DEFAULT_STATS.hardSolved,
        ranking: typeof parsed.ranking === 'number' ? parsed.ranking : DEFAULT_STATS.ranking,
        isLive: Boolean(parsed.isLive),
        fetchedAt: parsed.fetchedAt || '',
      }
    }
  } catch {
    // Ignore restricted storage access
  }
  return DEFAULT_STATS
}

function notifyAll(next: LeetCodeStats) {
  latestStats = next
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota / private mode issues
  }
  listeners.forEach((listener) => listener(next))
}

async function fetchLeetCodeStats(force = false): Promise<LeetCodeStats> {
  const now = Date.now()
  if (!force && inFlightRequest) return inFlightRequest
  if (!force && lastFetchTimestamp > 0 && now - lastFetchTimestamp < CLIENT_REFRESH_INTERVAL_MS) {
    return latestStats
  }

  inFlightRequest = (async () => {
    try {
      const response = await fetch(
        `/api/leetcode?username=${encodeURIComponent(siteConfig.leetcodeUsername)}`,
        {
          headers: { Accept: 'application/json' },
          cache: 'no-cache',
        },
      )

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = (await response.json()) as Partial<LeetCodeStats>
      if (typeof data.totalSolved === 'number' && Number.isFinite(data.totalSolved)) {
        lastFetchTimestamp = Date.now()
        const normalized: LeetCodeStats = {
          username: data.username || siteConfig.leetcodeUsername,
          totalSolved: data.totalSolved,
          easySolved: data.easySolved ?? latestStats.easySolved,
          mediumSolved: data.mediumSolved ?? latestStats.mediumSolved,
          hardSolved: data.hardSolved ?? latestStats.hardSolved,
          ranking: typeof data.ranking === 'number' ? data.ranking : latestStats.ranking,
          isLive: Boolean(data.isLive),
          fetchedAt: data.fetchedAt || new Date().toISOString(),
        }
        notifyAll(normalized)
        return normalized
      }
    } catch {
      // Keep fallback or cached values silently when offline or in static preview
    } finally {
      inFlightRequest = null
    }

    return latestStats
  })()

  return inFlightRequest
}

/**
 * Syncs live LeetCode problem-solving stats across all sections from a single deduplicated request.
 */
export function useLeetCodeStats(): LeetCodeStats {
  const [stats, setStats] = useState<LeetCodeStats>(latestStats)

  useEffect(() => {
    listeners.add(setStats)
    void fetchLeetCodeStats()

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void fetchLeetCodeStats()
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      listeners.delete(setStats)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return stats
}
