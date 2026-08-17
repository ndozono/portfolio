import { describe, expect, it } from 'vitest'
import { tokenize } from './highlight'

describe('tokenize', () => {
  it('classifies keywords', () => {
    const tokens = tokenize('const x = 1')
    expect(tokens.find((t) => t.value === 'const')?.type).toBe('keyword')
  })

  it('classifies strings', () => {
    const tokens = tokenize('const s = "hi"')
    expect(tokens.find((t) => t.value === '"hi"')?.type).toBe('string')
  })

  it('classifies comments', () => {
    const tokens = tokenize('// note')
    expect(tokens[0]?.type).toBe('comment')
  })

  it('classifies numbers and PascalCase types', () => {
    const tokens = tokenize('let n: Metric = 42')
    expect(tokens.find((t) => t.value === '42')?.type).toBe('number')
    expect(tokens.find((t) => t.value === 'Metric')?.type).toBe('type')
  })

  it('round-trips content without losing characters', () => {
    const src = 'function f(a: number) { return a + 1 }'
    expect(tokenize(src).map((t) => t.value).join('')).toBe(src)
  })
})
