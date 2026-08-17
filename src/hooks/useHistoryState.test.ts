import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useHistoryState } from './useHistoryState'

describe('useHistoryState', () => {
  it('sets a new value and enables undo', () => {
    const { result } = renderHook(() => useHistoryState(0))
    expect(result.current.canUndo).toBe(false)
    act(() => result.current.set(1))
    expect(result.current.state).toBe(1)
    expect(result.current.canUndo).toBe(true)
  })

  it('undoes and redoes across the timeline', () => {
    const { result } = renderHook(() => useHistoryState('a'))
    act(() => result.current.set('b'))
    act(() => result.current.set('c'))
    act(() => result.current.undo())
    expect(result.current.state).toBe('b')
    act(() => result.current.redo())
    expect(result.current.state).toBe('c')
  })

  it('clears the redo stack after a fresh edit', () => {
    const { result } = renderHook(() => useHistoryState(0))
    act(() => result.current.set(1))
    act(() => result.current.undo())
    act(() => result.current.set(2))
    expect(result.current.canRedo).toBe(false)
    expect(result.current.state).toBe(2)
  })

  it('ignores a no-op set of the same value', () => {
    const { result } = renderHook(() => useHistoryState(5))
    act(() => result.current.set(5))
    expect(result.current.canUndo).toBe(false)
  })
})
