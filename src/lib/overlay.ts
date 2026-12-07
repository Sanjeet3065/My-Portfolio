const inertCounts = new Map<string, number>()

/**
 * Marks background landmark containers as `inert` using per-ID reference counts
 * so nested or sequential overlays never leave sibling controls focusable or restore early.
 */
export function lockBackgroundRegions(ids: readonly string[]): () => void {
  if (typeof document === 'undefined') return () => {}

  const acquired: string[] = []
  for (const id of ids) {
    const element = document.getElementById(id)
    if (!element) continue
    const nextCount = (inertCounts.get(id) ?? 0) + 1
    inertCounts.set(id, nextCount)
    element.setAttribute('inert', '')
    acquired.push(id)
  }

  let released = false
  return () => {
    if (released) return
    released = true
    for (const id of acquired) {
      const remaining = (inertCounts.get(id) ?? 1) - 1
      if (remaining <= 0) {
        inertCounts.delete(id)
        document.getElementById(id)?.removeAttribute('inert')
      } else {
        inertCounts.set(id, remaining)
      }
    }
  }
}

/**
 * Returns true when an active blocking modal/drawer (`[data-blocking-modal="true"]`)
 * should intercept Escape rather than background widgets like the AI assistant.
 */
export function hasBlockingModalOpen(): boolean {
  if (typeof document === 'undefined') return false
  return document.querySelector('[data-blocking-modal="true"]') !== null
}
