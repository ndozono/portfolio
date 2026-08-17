/**
 * A description of the REAL test suite. Counts are the actual output of
 * `npm test` (Vitest) as of the last run — not invented. Re-run the suite to
 * verify; if these numbers ever drift from reality, that is a bug in this file.
 */
export interface TestSuite {
  file: string
  kind: 'unit' | 'hook' | 'component'
  count: number
  covers: string
}

export const testSuites: TestSuite[] = [
  { file: 'src/lib/cn.test.ts', kind: 'unit', count: 5, covers: 'Class-name joiner: strings, falsy values, conditional objects.' },
  { file: 'src/lib/asyncState.test.ts', kind: 'unit', count: 7, covers: 'Async state machine: every transition of the discriminated union.' },
  { file: 'src/lib/highlight.test.ts', kind: 'unit', count: 5, covers: 'Syntax tokenizer: keyword/string/comment/number/type + lossless round-trip.' },
  { file: 'src/lib/webVitals.test.ts', kind: 'unit', count: 3, covers: 'Web-Vitals rating thresholds (good / needs-improvement / poor).' },
  { file: 'src/lib/storage.test.ts', kind: 'unit', count: 4, covers: 'Defensive storage: round-trip, missing keys, corrupt JSON, removal.' },
  { file: 'src/hooks/useHistoryState.test.ts', kind: 'hook', count: 4, covers: 'Undo/redo timeline, redo-stack clearing, no-op guarding.' },
  { file: 'src/components/ui/Button.test.tsx', kind: 'component', count: 4, covers: 'Click handling, loading → disabled + aria-busy, label persistence.' },
  { file: 'src/components/ui/Field.test.tsx', kind: 'component', count: 3, covers: 'Label association, aria-invalid + error wiring, hint description.' },
]

export const testTotals = {
  files: testSuites.length,
  tests: testSuites.reduce((n, s) => n + s.count, 0),
  runner: 'Vitest + Testing Library (jsdom)',
}
