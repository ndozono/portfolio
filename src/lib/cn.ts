/**
 * Minimal class-name joiner. Purpose-built instead of pulling in `clsx`:
 * it is ~8 lines, fully typed, zero dependency, and covers every case this
 * project needs (strings + conditional objects). See the Decisions lab.
 */
export type ClassValue =
  | string
  | number
  | false
  | null
  | undefined
  | Record<string, boolean | null | undefined>

export function cn(...values: ClassValue[]): string {
  const out: string[] = []
  for (const value of values) {
    if (!value) continue
    if (typeof value === 'string' || typeof value === 'number') {
      out.push(String(value))
    } else {
      for (const key in value) {
        if (value[key]) out.push(key)
      }
    }
  }
  return out.join(' ')
}
