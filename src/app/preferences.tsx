import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { readJSON, writeJSON } from '../lib/storage'
import { idbSet } from '../lib/idb'

export type ThemeChoice = 'light' | 'dark' | 'system'
export type Density = 'comfortable' | 'compact' | 'large'

export interface Preferences {
  theme: ThemeChoice
  reducedMotion: boolean
  highContrast: boolean
  density: Density
  keyboardHints: boolean
}

const DEFAULTS: Preferences = {
  theme: 'system',
  reducedMotion: false,
  highContrast: false,
  density: 'comfortable',
  keyboardHints: false,
}

const KEY = 'portfolio.prefs.v1'

interface PreferencesContextValue {
  prefs: Preferences
  resolvedTheme: 'light' | 'dark'
  set: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void
  reset: () => void
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

function systemPrefersDark(): boolean {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches
}

/** Push the current preferences onto <html> as attributes the CSS reads. */
function applyToDocument(prefs: Preferences, resolved: 'light' | 'dark') {
  const el = document.documentElement
  el.dataset.theme = resolved
  if (prefs.highContrast) el.dataset.contrast = 'high'
  else delete el.dataset.contrast
  if (prefs.density === 'comfortable') delete el.dataset.density
  else el.dataset.density = prefs.density
  if (prefs.reducedMotion) el.dataset.motion = 'reduced'
  else delete el.dataset.motion
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Preferences>(() => ({ ...DEFAULTS, ...readJSON(KEY, DEFAULTS) }))
  const [systemDark, setSystemDark] = useState(systemPrefersDark)
  const firstRun = useRef(true)

  const resolvedTheme: 'light' | 'dark' =
    prefs.theme === 'system' ? (systemDark ? 'dark' : 'light') : prefs.theme

  // React to OS theme changes when the user is on "system".
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Apply + persist whenever anything changes.
  useEffect(() => {
    applyToDocument(prefs, resolvedTheme)
    writeJSON(KEY, prefs)
    // Mirror to IndexedDB to demonstrate durable, structured persistence.
    if (!firstRun.current) void idbSet(KEY, prefs)
    firstRun.current = false
  }, [prefs, resolvedTheme])

  const set = useCallback<PreferencesContextValue['set']>((key, value) => {
    setPrefs((p) => ({ ...p, [key]: value }))
  }, [])

  const reset = useCallback(() => setPrefs(DEFAULTS), [])

  const value = useMemo(
    () => ({ prefs, resolvedTheme, set, reset }),
    [prefs, resolvedTheme, set, reset],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext)
  if (!ctx) throw new Error('usePreferences must be used within <PreferencesProvider>')
  return ctx
}

/**
 * Runs before React hydrates (see main.tsx) to set the theme attribute from
 * storage synchronously, preventing a flash of the wrong theme (FOUC).
 */
export function bootstrapTheme() {
  try {
    const stored = { ...DEFAULTS, ...readJSON<Preferences>(KEY, DEFAULTS) }
    const resolved = stored.theme === 'system' ? (systemPrefersDark() ? 'dark' : 'light') : stored.theme
    applyToDocument(stored, resolved)
  } catch {
    document.documentElement.dataset.theme = systemPrefersDark() ? 'dark' : 'light'
  }
}
