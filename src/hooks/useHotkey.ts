import { useEffect } from 'react'

interface HotkeyOptions {
  meta?: boolean // Cmd (mac) or Ctrl (win/linux)
  shift?: boolean
  enabled?: boolean
  allowInInput?: boolean
}

const isEditable = (el: EventTarget | null): boolean => {
  if (!(el instanceof HTMLElement)) return false
  return el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)
}

/**
 * Register a document-level keyboard shortcut. `meta` matches Cmd on macOS and
 * Ctrl elsewhere so Ctrl/Cmd+K works everywhere without branching in callers.
 */
export function useHotkey(key: string, handler: (e: KeyboardEvent) => void, opts: HotkeyOptions = {}) {
  const { meta = false, shift = false, enabled = true, allowInInput = false } = opts

  useEffect(() => {
    if (!enabled) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (!allowInInput && isEditable(e.target)) return
      const metaMatch = meta ? e.metaKey || e.ctrlKey : !e.metaKey && !e.ctrlKey
      const shiftMatch = shift ? e.shiftKey : true
      if (e.key.toLowerCase() === key.toLowerCase() && metaMatch && shiftMatch) {
        handler(e)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [key, handler, meta, shift, enabled, allowInInput])
}
