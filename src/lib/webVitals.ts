/**
 * Real Core Web Vitals, measured in the visitor's own browser via the
 * Performance API + PerformanceObserver. Nothing here is faked or hard-coded —
 * if a metric can't be observed (unsupported browser / entry never fires) it
 * stays `null` and the UI says so. See src/features/performance.
 */
export type MetricName = 'TTFB' | 'FCP' | 'LCP' | 'CLS' | 'INP'

export type MetricRating = 'good' | 'needs-improvement' | 'poor'

export interface Metric {
  name: MetricName
  value: number | null
  unit: 'ms' | 'score'
  rating: MetricRating | null
}

// Google's field thresholds: [good <= t1, needs-improvement <= t2, else poor]
const THRESHOLDS: Record<MetricName, [number, number]> = {
  TTFB: [800, 1800],
  FCP: [1800, 3000],
  LCP: [2500, 4000],
  CLS: [0.1, 0.25],
  INP: [200, 500],
}

export function rate(name: MetricName, value: number): MetricRating {
  const [good, ni] = THRESHOLDS[name]
  if (value <= good) return 'good'
  if (value <= ni) return 'needs-improvement'
  return 'poor'
}

type Listener = (m: Metric) => void

/** Subscribe to metrics as they resolve. Returns an unsubscribe/cleanup fn. */
export function observeVitals(onMetric: Listener): () => void {
  const observers: PerformanceObserver[] = []
  const emit = (name: MetricName, value: number | null, unit: Metric['unit']) =>
    onMetric({ name, value, unit, rating: value == null ? null : rate(name, value) })

  // TTFB — available synchronously from the navigation entry.
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (nav) emit('TTFB', Math.max(0, nav.responseStart), 'ms')
  } catch {
    /* ignore */
  }

  const safeObserve = (type: string, cb: (entries: PerformanceEntryList) => void) => {
    try {
      const po = new PerformanceObserver((list) => cb(list.getEntries()))
      po.observe({ type, buffered: true } as PerformanceObserverInit)
      observers.push(po)
    } catch {
      /* type unsupported in this browser */
    }
  }

  // FCP
  safeObserve('paint', (entries) => {
    for (const e of entries) {
      if (e.name === 'first-contentful-paint') emit('FCP', e.startTime, 'ms')
    }
  })

  // LCP — keep the largest; it can update until the page is interacted with.
  let lcp = 0
  safeObserve('largest-contentful-paint', (entries) => {
    const last = entries[entries.length - 1]
    if (last) {
      lcp = last.startTime
      emit('LCP', lcp, 'ms')
    }
  })

  // CLS — sum of unexpected layout shifts.
  let cls = 0
  safeObserve('layout-shift', (entries) => {
    for (const e of entries as unknown as Array<{ value: number; hadRecentInput: boolean }>) {
      if (!e.hadRecentInput) cls += e.value
    }
    emit('CLS', Number(cls.toFixed(4)), 'score')
  })

  // INP proxy — worst interaction latency observed via the Event Timing API.
  let inp = 0
  safeObserve('event', (entries) => {
    for (const e of entries as unknown as Array<{ duration: number }>) {
      if (e.duration > inp) {
        inp = e.duration
        emit('INP', Math.round(inp), 'ms')
      }
    }
  })

  return () => observers.forEach((o) => o.disconnect())
}

/** Round-trip a `performance.measure()` and return its duration in ms. */
export function measureSync(label: string, work: () => void): number {
  const start = `${label}-start`
  const end = `${label}-end`
  performance.mark(start)
  work()
  performance.mark(end)
  const measure = performance.measure(label, start, end)
  return measure.duration
}
