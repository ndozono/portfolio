import { describe, expect, it } from 'vitest'
import { rate } from './webVitals'

describe('rate (Web Vitals thresholds)', () => {
  it('rates LCP by Google field thresholds', () => {
    expect(rate('LCP', 2000)).toBe('good')
    expect(rate('LCP', 3000)).toBe('needs-improvement')
    expect(rate('LCP', 5000)).toBe('poor')
  })

  it('rates CLS on its unitless scale', () => {
    expect(rate('CLS', 0.05)).toBe('good')
    expect(rate('CLS', 0.2)).toBe('needs-improvement')
    expect(rate('CLS', 0.4)).toBe('poor')
  })

  it('treats the exact threshold as the better bucket', () => {
    expect(rate('TTFB', 800)).toBe('good')
    expect(rate('TTFB', 1800)).toBe('needs-improvement')
  })
})
