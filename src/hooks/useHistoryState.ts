import { useCallback, useMemo, useState } from 'react'

interface History<T> {
  past: T[]
  present: T
  future: T[]
}

export interface HistoryState<T> {
  state: T
  set: (next: T | ((prev: T) => T)) => void
  undo: () => void
  redo: () => void
  reset: (value: T) => void
  canUndo: boolean
  canRedo: boolean
}

/**
 * Undo/redo state container. Bounded so a long editing session can't grow the
 * heap without limit. Powers the Playground's Ctrl+Z / Ctrl+Shift+Z.
 */
export function useHistoryState<T>(initial: T, limit = 50): HistoryState<T> {
  const [history, setHistory] = useState<History<T>>({ past: [], present: initial, future: [] })

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      setHistory((h) => {
        const value = typeof next === 'function' ? (next as (p: T) => T)(h.present) : next
        if (Object.is(value, h.present)) return h
        const past = [...h.past, h.present].slice(-limit)
        return { past, present: value, future: [] }
      })
    },
    [limit],
  )

  const undo = useCallback(() => {
    setHistory((h) => {
      if (h.past.length === 0) return h
      const previous = h.past[h.past.length - 1] as T
      return { past: h.past.slice(0, -1), present: previous, future: [h.present, ...h.future] }
    })
  }, [])

  const redo = useCallback(() => {
    setHistory((h) => {
      if (h.future.length === 0) return h
      const next = h.future[0] as T
      return { past: [...h.past, h.present], present: next, future: h.future.slice(1) }
    })
  }, [])

  const reset = useCallback((value: T) => setHistory({ past: [], present: value, future: [] }), [])

  return useMemo(
    () => ({
      state: history.present,
      set,
      undo,
      redo,
      reset,
      canUndo: history.past.length > 0,
      canRedo: history.future.length > 0,
    }),
    [history, set, undo, redo, reset],
  )
}
