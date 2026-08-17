import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { readJSON, writeJSON } from '../lib/storage'
import { strings } from '../i18n/strings'
import type { StringKey } from '../i18n/strings'

export type Locale = 'en' | 'ja'
const KEY = 'portfolio.locale.v1'

/** A value that exists in both languages. */
export type Localized<T = string> = { en: T; ja: T }

interface I18nContextValue {
  locale: Locale
  setLocale: (l: Locale) => void
  toggle: () => void
  /** Translate a chrome/UI string key. */
  t: (key: StringKey) => string
  /** Pick the current language out of a Localized value. */
  pick: <T>(value: Localized<T>) => T
}

const I18nContext = createContext<I18nContextValue | null>(null)

function detectDefault(): Locale {
  const stored = readJSON<Locale | null>(KEY, null)
  if (stored === 'en' || stored === 'ja') return stored
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('ja')) return 'ja'
  return 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectDefault)

  useEffect(() => {
    document.documentElement.lang = locale
    writeJSON(KEY, locale)
  }, [locale])

  const setLocale = useCallback((l: Locale) => setLocaleState(l), [])
  const toggle = useCallback(() => setLocaleState((l) => (l === 'en' ? 'ja' : 'en')), [])

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      toggle,
      t: (key) => strings[key]?.[locale] ?? strings[key]?.en ?? key,
      pick: (v) => v[locale],
    }),
    [locale, setLocale, toggle],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within <I18nProvider>')
  return ctx
}
