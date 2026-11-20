/**
 * Whether a once-in-a-while launch prompt is due: on launch `first`, then every
 * `every` launches after it.
 */
export function launchPromptDue(launches: number, first: number, every: number): boolean {
  return launches >= first && (launches - first) % every === 0
}

export function readStoredNumber(key: string): number {
  try {
    return Number(localStorage.getItem(key)) || 0
  } catch {
    return 0
  }
}

/** Returns false when storage is unavailable, so callers can stay quiet instead of nagging. */
export function writeStoredNumber(key: string, value: number): boolean {
  try {
    localStorage.setItem(key, String(value))
    return true
  } catch {
    return false
  }
}
