import { describe, expect, it } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('joins truthy string values', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c')
  })

  it('drops falsy values', () => {
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b')
  })

  it('includes object keys whose value is truthy', () => {
    expect(cn('base', { active: true, disabled: false })).toBe('base active')
  })

  it('handles numbers', () => {
    expect(cn('col', 0, 1)).toBe('col 1')
  })

  it('returns empty string with no valid input', () => {
    expect(cn(false, null, undefined)).toBe('')
  })
})
