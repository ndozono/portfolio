import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useHotkey } from '../hooks/useHotkey'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { usePreferences } from './preferences'
import { useToast } from './toast'

export interface Command {
  id: string
  label: string
  hint?: string
  group: 'Navigate' | 'Theme' | 'Accessibility' | 'Actions'
  keywords?: string
  run: () => void
}

interface PaletteContextValue {
  open: () => void
}

const PaletteContext = createContext<PaletteContextValue | null>(null)

export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const trapRef = useFocusTrap<HTMLDivElement>(isOpen)

  const navigate = useNavigate()
  const { prefs, resolvedTheme, set } = usePreferences()
  const { push } = useToast()

  const open = () => {
    setQuery('')
    setActiveIndex(0)
    setIsOpen(true)
  }

  useHotkey('k', (e) => {
    e.preventDefault()
    setIsOpen((o) => !o)
  }, { meta: true, allowInInput: true })

  useEffect(() => {
    if (isOpen) requestAnimationFrame(() => inputRef.current?.focus())
  }, [isOpen])

  const commands = useMemo<Command[]>(() => {
    const go = (path: string) => () => {
      navigate(path)
      setIsOpen(false)
    }
    return [
      { id: 'home', label: 'Go to Home', group: 'Navigate', run: go('/') },
      { id: 'exp', label: 'Go to Experience', group: 'Navigate', run: go('/experience') },
      { id: 'cases', label: 'Go to Case Studies', group: 'Navigate', run: go('/case-studies') },
      { id: 'pg-comp', label: 'Open Component Lab', group: 'Navigate', run: go('/playground/components') },
      { id: 'pg-state', label: 'Open State Lab', group: 'Navigate', run: go('/playground/states') },
      { id: 'pg-a11y', label: 'Open Accessibility Lab', group: 'Navigate', run: go('/playground/accessibility') },
      { id: 'pg-perf', label: 'Open Performance Lab', group: 'Navigate', run: go('/playground/performance') },
      { id: 'pg-err', label: 'Open Error Lab', group: 'Navigate', run: go('/playground/errors') },
      { id: 'pg-arch', label: 'Open Architecture Explorer', group: 'Navigate', run: go('/playground/architecture') },
      { id: 'decisions', label: 'Open Engineering Decisions', group: 'Navigate', run: go('/playground/decisions') },
      { id: 'pg-test', label: 'Open Testing Lab', group: 'Navigate', run: go('/playground/testing') },
      { id: 'pg-resp', label: 'Open Responsive Lab', group: 'Navigate', run: go('/playground/responsive') },
      { id: 'diag', label: 'Open Self Diagnostics', group: 'Navigate', run: go('/diagnostics') },
      { id: 'contact', label: 'Go to Contact', group: 'Navigate', run: go('/contact') },
      {
        id: 'theme',
        label: `Toggle theme (now: ${resolvedTheme})`,
        group: 'Theme',
        keywords: 'dark light mode',
        run: () => {
          set('theme', resolvedTheme === 'dark' ? 'light' : 'dark')
          push(`Theme set to ${resolvedTheme === 'dark' ? 'light' : 'dark'}`, 'info', 1600)
          setIsOpen(false)
        },
      },
      {
        id: 'motion',
        label: `${prefs.reducedMotion ? 'Disable' : 'Enable'} reduced motion`,
        group: 'Accessibility',
        run: () => {
          set('reducedMotion', !prefs.reducedMotion)
          setIsOpen(false)
        },
      },
      {
        id: 'contrast',
        label: `${prefs.highContrast ? 'Disable' : 'Enable'} high contrast`,
        group: 'Accessibility',
        run: () => {
          set('highContrast', !prefs.highContrast)
          setIsOpen(false)
        },
      },
      { id: 'errsim', label: 'Run an error simulation', group: 'Actions', run: go('/playground/errors') },
      { id: 'perfcheck', label: 'Show performance metrics', group: 'Actions', run: go('/playground/performance') },
    ]
  }, [navigate, prefs, resolvedTheme, set, push])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) => (c.label + ' ' + (c.keywords ?? '') + ' ' + c.group).toLowerCase().includes(q))
  }, [commands, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      filtered[activeIndex]?.run()
    } else if (e.key === 'Escape') {
      setIsOpen(false)
    }
  }

  return (
    <PaletteContext.Provider value={{ open }}>
      {children}
      {isOpen && (
        <div className="palette-overlay" onMouseDown={() => setIsOpen(false)}>
          <div
            ref={trapRef}
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
          >
            <input
              ref={inputRef}
              className="palette__input"
              placeholder="Type a command or search…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              role="combobox"
              aria-expanded="true"
              aria-controls="palette-list"
              aria-activedescendant={filtered[activeIndex] ? `cmd-${filtered[activeIndex].id}` : undefined}
              aria-autocomplete="list"
            />
            <ul className="palette__list" id="palette-list" role="listbox">
              {filtered.length === 0 && <li className="palette__empty muted">No commands match “{query}”.</li>}
              {filtered.map((c, i) => (
                <li
                  key={c.id}
                  id={`cmd-${c.id}`}
                  role="option"
                  aria-selected={i === activeIndex}
                  className={`palette__item${i === activeIndex ? ' palette__item--active' : ''}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => c.run()}
                >
                  <span>{c.label}</span>
                  <span className="palette__group">{c.group}</span>
                </li>
              ))}
            </ul>
            <div className="palette__foot muted">
              <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
              <span><kbd>↵</kbd> select</span>
              <span><kbd>Esc</kbd> close</span>
            </div>
          </div>
        </div>
      )}
    </PaletteContext.Provider>
  )
}

export function useCommandPalette(): PaletteContextValue {
  const ctx = useContext(PaletteContext)
  if (!ctx) throw new Error('useCommandPalette must be used within provider')
  return ctx
}
