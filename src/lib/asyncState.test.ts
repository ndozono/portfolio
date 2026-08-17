import { describe, expect, it } from 'vitest'
import { asyncReducer } from './asyncState'
import type { AsyncState } from './asyncState'

type S = AsyncState<number[]>

describe('asyncReducer', () => {
  it('starts fetching from idle', () => {
    expect(asyncReducer<number[]>({ status: 'idle' }, { type: 'FETCH' })).toEqual({ status: 'loading' })
  })

  it('resolves to success with data', () => {
    const next = asyncReducer<number[]>({ status: 'loading' }, { type: 'RESOLVE', data: [1, 2] })
    expect(next).toEqual({ status: 'success', data: [1, 2] })
  })

  it('resolves to empty when flagged', () => {
    const next = asyncReducer<number[]>({ status: 'loading' }, { type: 'RESOLVE', data: [], empty: true })
    expect(next).toEqual({ status: 'empty' })
  })

  it('rejects to an error state carrying the message', () => {
    const next: S = asyncReducer<number[]>({ status: 'loading' }, { type: 'REJECT', error: 'boom' })
    expect(next).toEqual({ status: 'error', error: 'boom' })
  })

  it('marks optimistic success distinctly', () => {
    const next = asyncReducer<number[]>({ status: 'idle' }, { type: 'OPTIMISTIC', data: [9] })
    expect(next).toEqual({ status: 'success', data: [9], optimistic: true })
  })

  it('tracks retry attempts', () => {
    expect(asyncReducer<number[]>({ status: 'error', error: 'x' }, { type: 'RETRY', attempt: 2 })).toEqual({
      status: 'retrying',
      attempt: 2,
    })
  })

  it('resets to idle', () => {
    expect(asyncReducer<number[]>({ status: 'success', data: [1] }, { type: 'RESET' })).toEqual({ status: 'idle' })
  })
})
