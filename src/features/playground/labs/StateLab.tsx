import { useEffect, useReducer, useRef, useState } from 'react'
import { asyncReducer } from '../../../lib/asyncState'
import type { AsyncState } from '../../../lib/asyncState'
import { Button, CodeBlock, Segmented, SkeletonCard, StatusBlock } from '../../../components/ui'
import { LabHeader, Panel, Stage, WhyBox } from '../LabShell'
import { useToast } from '../../../app/toast'
import { useI18n } from '../../../app/i18n'

type Outcome = 'success' | 'empty' | 'error' | 'timeout'
interface Item {
  id: number
  title: string
}

const SAMPLE: Item[] = [
  { id: 1, title: 'Design review notes' },
  { id: 2, title: 'API contract draft' },
  { id: 3, title: 'Accessibility audit' },
]

const CODE = `type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'empty' }
  | { status: 'error'; error: string }

// data only exists in success; error only in error.
// Rendering 'data' while 'loading' is now impossible.`

function useSimulatedFetch() {
  const [state, dispatch] = useReducer(asyncReducer<Item[]>, { status: 'idle' })
  const timer = useRef<number | null>(null)

  const run = (outcome: Outcome, attempt = 0) => {
    if (timer.current) window.clearTimeout(timer.current)
    dispatch(attempt > 0 ? { type: 'RETRY', attempt } : { type: 'FETCH' })
    const latency = outcome === 'timeout' ? 2200 : 900
    timer.current = window.setTimeout(() => {
      if (outcome === 'success') dispatch({ type: 'RESOLVE', data: SAMPLE })
      else if (outcome === 'empty') dispatch({ type: 'RESOLVE', data: [], empty: true })
      else if (outcome === 'error') dispatch({ type: 'REJECT', error: 'HTTP 500 — Internal Server Error' })
      else dispatch({ type: 'REJECT', error: 'Request timed out after 2000ms' })
    }, latency)
  }

  useEffect(() => () => void (timer.current && window.clearTimeout(timer.current)), [])
  return { state, run, reset: () => dispatch({ type: 'RESET' }) }
}

function StateView({ state, onRetry }: { state: AsyncState<Item[]>; onRetry: () => void }) {
  switch (state.status) {
    case 'idle':
      return <p className="muted">Idle — pick an outcome and press Fetch.</p>
    case 'loading':
      return <SkeletonCard />
    case 'retrying':
      return (
        <div className="stack">
          <p className="muted">Retrying… (attempt {state.attempt})</p>
          <SkeletonCard />
        </div>
      )
    case 'empty':
      return <StatusBlock icon="◍" title="Nothing here yet" message="The request succeeded but returned no items." />
    case 'error':
      return (
        <StatusBlock
          tone="error"
          icon="⚠"
          title="Request failed"
          message={state.error}
          action={{ label: 'Retry', onClick: onRetry }}
        />
      )
    case 'success':
      return (
        <ul className="item-list">
          {state.data.map((item) => (
            <li key={item.id} className={state.optimistic ? 'item-list__row item-list__row--optimistic' : 'item-list__row'}>
              {item.title}
              {state.optimistic && <span className="badge">saving…</span>}
            </li>
          ))}
        </ul>
      )
  }
}

export default function StateLab() {
  const { push } = useToast()
  const { locale } = useI18n()
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)
  const { state, run } = useSimulatedFetch()
  const [outcome, setOutcome] = useState<Outcome>('success')
  const [online, setOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true)

  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => {
      window.removeEventListener('online', on)
      window.removeEventListener('offline', off)
    }
  }, [])

  // Optimistic demo: show the new item immediately, then confirm or roll back.
  const [items, setItems] = useState<Item[]>(SAMPLE)
  const [optimisticId, setOptimisticId] = useState<number | null>(null)
  const addOptimistic = (willFail: boolean) => {
    const temp = { id: Date.now(), title: 'New note (pending)' }
    setItems((prev) => [temp, ...prev])
    setOptimisticId(temp.id)
    setTimeout(() => {
      if (willFail) {
        setItems((prev) => prev.filter((i) => i.id !== temp.id))
        push('Save failed — rolled back the optimistic update', 'error')
      } else {
        setItems((prev) => prev.map((i) => (i.id === temp.id ? { ...i, title: 'New note' } : i)))
        push('Saved', 'success')
      }
      setOptimisticId(null)
    }, 1100)
  }

  return (
    <div className="lab">
      <LabHeader title={L('State Lab', '状態ラボ')} kicker={L('Playground / States', 'プレイグラウンド / 状態')}>
        {L(
          'The states between “loading” and “done” are where real apps live. This lab drives one screen through every one of them with a typed state machine — and shows exactly what happens when an API fails.',
          '「ローディング」と「完了」の間の状態こそ、実際のアプリが生きる場所です。このラボは、型付きの状態機械で1つの画面をそれらすべての状態に通し、APIが失敗したときに何が起きるかを正確に見せます。',
        )}
      </LabHeader>

      <Panel
        title="Async lifecycle"
        aside={
          <Segmented<Outcome>
            label="Simulated outcome"
            value={outcome}
            onChange={setOutcome}
            options={[
              { value: 'success', label: 'Success' },
              { value: 'empty', label: 'Empty' },
              { value: 'error', label: 'Error 500' },
              { value: 'timeout', label: 'Timeout' },
            ]}
          />
        }
      >
        <div className="demo-row" style={{ marginBottom: 'var(--space-4)' }}>
          <Button onClick={() => run(outcome)}>Fetch</Button>
          <Button variant="secondary" onClick={() => run(outcome, 1)}>
            Fetch with retry
          </Button>
          <span className="badge">
            state: <strong className="mono">{state.status}</strong>
          </span>
        </div>
        <Stage>
          <StateView state={state} onRetry={() => run('success', 1)} />
        </Stage>
        <CodeBlock code={CODE} filename="lib/asyncState.ts" highlightLines={[7, 8]} />
      </Panel>

      <Panel title="Optimistic updates">
        <p className="muted" style={{ marginBottom: 'var(--space-4)' }}>
          The UI updates immediately, then reconciles with the server — and rolls back cleanly on failure.
        </p>
        <div className="demo-row" style={{ marginBottom: 'var(--space-4)' }}>
          <Button size="sm" onClick={() => addOptimistic(false)}>
            Add (succeeds)
          </Button>
          <Button size="sm" variant="secondary" onClick={() => addOptimistic(true)}>
            Add (fails → rollback)
          </Button>
        </div>
        <Stage>
          <ul className="item-list">
            {items.map((item) => (
              <li
                key={item.id}
                className={`item-list__row${item.id === optimisticId ? ' item-list__row--optimistic' : ''}`}
              >
                {item.title}
                {item.id === optimisticId && <span className="badge">pending</span>}
              </li>
            ))}
          </ul>
        </Stage>
        <WhyBox
          points={[
            'Optimistic state is marked explicitly (optimistic: true), never confused with confirmed data.',
            'On failure the temporary item is removed and the user is told — no silent divergence from the server.',
          ]}
        />
      </Panel>

      <Panel title="Offline awareness">
        <Stage caption="This reflects your real connection via the online/offline events. Toggle your network to see it change.">
          <div className="offline-banner" data-online={online}>
            <span className={`status-dot status-dot--${online ? 'ok' : 'error'}`} />
            {online ? 'Online — changes sync normally.' : 'Offline — changes are queued locally until you reconnect.'}
          </div>
        </Stage>
      </Panel>
    </div>
  )
}
