import { beforeEach, describe, expect, it } from 'vitest'
import { readJSON, writeJSON, removeKey } from './storage'

describe('storage', () => {
  beforeEach(() => localStorage.clear())

  it('writes and reads JSON round-trip', () => {
    writeJSON('k', { a: 1, b: [2, 3] })
    expect(readJSON('k', null)).toEqual({ a: 1, b: [2, 3] })
  })

  it('returns the fallback for a missing key', () => {
    expect(readJSON('missing', 'fallback')).toBe('fallback')
  })

  it('returns the fallback for corrupt JSON instead of throwing', () => {
    localStorage.setItem('bad', '{not json')
    expect(readJSON('bad', 42)).toBe(42)
  })

  it('removes a key', () => {
    writeJSON('k', 1)
    removeKey('k')
    expect(readJSON('k', 'gone')).toBe('gone')
  })
})
