import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { observeVitals, measureSync } from '../../../lib/webVitals'
import type { Metric } from '../../../lib/webVitals'
import { Button, CodeBlock, Input } from '../../../components/ui'
import { LabHeader, Panel, Stage, WhyBox } from '../LabShell'
import { useI18n } from '../../../app/i18n'

const METRIC_DESC: Record<string, string> = {
  TTFB: 'Time to first byte — server/network responsiveness.',
  FCP: 'First contentful paint — first pixels drawn.',
  LCP: 'Largest contentful paint — main content visible.',
  CLS: 'Cumulative layout shift — visual stability (lower is better).',
  INP: 'Interaction to next paint — input responsiveness.',
}

function MetricCard({ m }: { m: Metric }) {
  const display = m.value == null ? '—' : m.unit === 'ms' ? `${Math.round(m.value)}ms` : m.value.toFixed(3)
  return (
    <div className={`metric metric--${m.rating ?? 'none'}`}>
      <div className="metric__top">
        <span className="metric__name mono">{m.name}</span>
        {m.rating && <span className={`metric__rating metric__rating--${m.rating}`}>{m.rating}</span>}
      </div>
      <div className="metric__value">{display}</div>
      <p className="metric__desc muted">{METRIC_DESC[m.name]}</p>
    </div>
  )
}

/** Expensive child: runs a big loop and reports each render via onRender. */
function ExpensiveList({ seed, onRender }: { seed: number; onRender: () => void }) {
  // Effect (not render body) so the count is accurate on updates and isn't
  // inflated by StrictMode's render double-invocation in development.
  useEffect(() => {
    onRender()
  })
  const rows = useMemo(() => {
    let acc = 0
    for (let i = 0; i < 200_000; i++) acc += (i * seed) % 7
    return Array.from({ length: 5 }, (_, i) => `Row ${i + 1} · checksum ${(acc + i) % 1000}`)
  }, [seed])
  return (
    <ul className="item-list">
      {rows.map((r) => (
        <li key={r} className="item-list__row">
          {r}
        </li>
      ))}
    </ul>
  )
}
const MemoExpensiveList = memo(ExpensiveList)

const MEMO_CODE = `// The expensive child only depends on \`seed\`, not the text field.
// memo() skips re-rendering it while unrelated parent state changes.
const MemoExpensiveList = memo(ExpensiveList)

// Inside, useMemo caches the 200k-iteration computation per \`seed\`.
const rows = useMemo(() => heavyCompute(seed), [seed])`

export default function PerformanceLab() {
  const { locale } = useI18n()
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)
  const [metrics, setMetrics] = useState<Record<string, Metric>>({})
  const [text, setText] = useState('')
  const [seed, setSeed] = useState(3)
  const [measured, setMeasured] = useState<number | null>(null)

  // Render counters prove the memoisation actually skips work. Stable
  // callbacks keep the memo comparison valid (only `seed` should matter).
  const [naiveCount, setNaiveCount] = useState(0)
  const [memoCount, setMemoCount] = useState(0)
  const bumpNaive = useCallback(() => setNaiveCount((c) => c + 1), [])
  const bumpMemo = useCallback(() => setMemoCount((c) => c + 1), [])

  useEffect(() => {
    const stop = observeVitals((m) => setMetrics((prev) => ({ ...prev, [m.name]: m })))
    return stop
  }, [])

  const order = ['TTFB', 'FCP', 'LCP', 'CLS', 'INP']
  const shown = order.map((k) => metrics[k]).filter(Boolean) as Metric[]

  const runMeasure = () => {
    const d = measureSync('heavy-sort', () => {
      const arr = Array.from({ length: 100_000 }, () => Math.random())
      arr.sort((a, b) => a - b)
    })
    setMeasured(d)
  }

  return (
    <div className="lab">
      <LabHeader
        title={L('Performance Lab', 'パフォーマンスラボ')}
        kicker={L('Playground / Performance', 'プレイグラウンド / パフォーマンス')}
      >
        {locale === 'ja' ? (
          <>
            実際の Core Web Vitals を、Performance API 経由で<em>あなたの</em>ブラウザから取得します——固定値は一切ありません。
            下では、メモ化が無駄な再描画をどう取り除くかをリアルタイムのビフォー/アフターで示します。
          </>
        ) : (
          <>
            Real Core Web Vitals, read from <em>your</em> browser via the Performance API — nothing here is hard-coded.
            Below, a live before/after shows how memoisation removes wasted renders.
          </>
        )}
      </LabHeader>

      <Panel title="Live Core Web Vitals">
        <p className="muted" style={{ marginBottom: 'var(--space-4)' }}>
          Measured on this page load. Some metrics (LCP, INP) refine as you interact; a “—” means this browser didn’t
          report that entry.
        </p>
        <div className="metric-grid">
          {shown.length === 0 ? (
            <p className="muted">Collecting metrics…</p>
          ) : (
            shown.map((m) => <MetricCard key={m.name} m={m} />)
          )}
        </div>
      </Panel>

      <Panel title="performance.measure()">
        <Stage caption="Runs a real 100k-element sort and times it with the User Timing API.">
          <div className="demo-row">
            <Button size="sm" onClick={runMeasure}>
              Run &amp; measure
            </Button>
            <span className="badge">
              duration: <strong className="mono">{measured == null ? '—' : `${measured.toFixed(1)}ms`}</strong>
            </span>
          </div>
        </Stage>
      </Panel>

      <Panel title="Before / after — wasted re-renders">
        <p className="muted" style={{ marginBottom: 'var(--space-4)' }}>
          Type in the field. The <strong>naive</strong> list re-runs its 200k-iteration compute on every keystroke; the{' '}
          <strong>memoised</strong> list ignores unrelated state and only recomputes when its <code>seed</code> changes.
          The counters are real.
        </p>
        <div className="demo-row" style={{ marginBottom: 'var(--space-4)' }}>
          <Input label="Type here (unrelated state)" value={text} onChange={(e) => setText(e.target.value)} />
          <Button variant="secondary" onClick={() => setSeed((s) => s + 1)} style={{ alignSelf: 'end' }}>
            Change seed ({seed})
          </Button>
        </div>
        <div className="ab-grid">
          <div className="ab-col ab-col--bad">
            <div className="ab-col__head">
              <span>Naive</span>
              <span className="badge">renders: {naiveCount}</span>
            </div>
            <ExpensiveList seed={seed} onRender={bumpNaive} />
          </div>
          <div className="ab-col ab-col--good">
            <div className="ab-col__head">
              <span>Memoised</span>
              <span className="badge">renders: {memoCount}</span>
            </div>
            <MemoExpensiveList seed={seed} onRender={bumpMemo} />
          </div>
        </div>
        <CodeBlock code={MEMO_CODE} filename="PerformanceLab.tsx" highlightLines={[3, 6]} />
        <WhyBox
          points={[
            'memo() + useMemo are used where a real, measurable cost exists — not sprinkled everywhere.',
            'Route-level code splitting (React.lazy) keeps the initial bundle small; each lab is its own chunk.',
            'The vendor chunk is split out so app changes don’t bust the React cache entry.',
          ]}
        />
      </Panel>
    </div>
  )
}
