/**
 * Typed, defensive wrappers around Web Storage.
 * Every access is guarded: private-mode Safari throws on setItem, storage may
 * be disabled entirely, and stored JSON can be corrupt. A portfolio that
 * crashes because localStorage is full is not "production-minded".
 */
export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeJSON<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeKey(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    /* ignore */
  }
}
