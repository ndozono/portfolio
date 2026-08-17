import { useState } from 'react'
import { ErrorBoundary } from '../../../app/ErrorBoundary'
import { Button, Modal, StatusBlock } from '../../../components/ui'
import { LabHeader, Panel, Stage, WhyBox } from '../LabShell'
import { useToast } from '../../../app/toast'
import { useI18n } from '../../../app/i18n'

type Scenario = '500' | 'offline' | 'timeout' | 'invalid' | 'permission'

const SCENARIOS: Record<Scenario, { title: string; message: string; retryable: boolean }> = {
  '500': { title: 'Server error', message: 'HTTP 500 — the server failed to complete the request.', retryable: true },
  offline: { title: 'You’re offline', message: 'No network connection. We’ll retry automatically when you reconnect.', retryable: true },
  timeout: { title: 'Request timed out', message: 'The server took too long to respond (>10s).', retryable: true },
  invalid: { title: 'Unexpected response', message: 'The response failed schema validation — we won’t render partial/garbage data.', retryable: false },
  permission: { title: 'Access denied', message: 'HTTP 403 — you don’t have permission to view this resource.', retryable: false },
}

/** A component that throws during render when asked — for the boundary demo. */
function Bomb({ crash }: { crash: boolean }) {
  if (crash) throw new Error('Bomb component threw during render (simulated).')
  return <p className="muted">This component is healthy. Arm and detonate it to see the boundary catch the throw.</p>
}

export default function ErrorLab() {
  const { push } = useToast()
  const { locale } = useI18n()
  const L = (en: string, ja: string) => (locale === 'ja' ? ja : en)
  const [scenario, setScenario] = useState<Scenario | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [crash, setCrash] = useState(false)
  const [boundaryKey, setBoundaryKey] = useState(0)

  const active = scenario ? SCENARIOS[scenario] : null

  return (
    <div className="lab">
      <LabHeader
        title={L('Error Engineering Lab', 'エラー処理ラボ')}
        kicker={L('Playground / Error Handling', 'プレイグラウンド / エラー処理')}
      >
        {L(
          'Handling failure well is most of frontend engineering. Trigger each scenario to see a purpose-built error state — with the right recovery affordances — and watch an Error Boundary contain a crash instead of blanking the page.',
          '失敗にうまく対処することは、フロントエンド開発の大半を占めます。各シナリオを実行すると、適切な復旧手段を備えた専用のエラー状態が見られ、Error Boundary がクラッシュを封じ込め、画面が真っ白にならない様子を確認できます。',
        )}
      </LabHeader>

      <Panel title="Failure simulator">
        <div className="sim-grid" style={{ marginBottom: 'var(--space-5)' }}>
          <Button variant="secondary" onClick={() => setScenario('500')}>
            Simulate 500
          </Button>
          <Button variant="secondary" onClick={() => setScenario('offline')}>
            Simulate offline
          </Button>
          <Button variant="secondary" onClick={() => setScenario('timeout')}>
            Simulate timeout
          </Button>
          <Button variant="secondary" onClick={() => setScenario('invalid')}>
            Simulate invalid data
          </Button>
          <Button variant="secondary" onClick={() => setScenario('permission')}>
            Simulate 403
          </Button>
          <Button variant="ghost" onClick={() => setScenario(null)}>
            Clear
          </Button>
        </div>
        <Stage>
          {active ? (
            <StatusBlock
              tone="error"
              icon="⚠"
              title={active.title}
              message={active.message}
              action={
                active.retryable
                  ? { label: 'Retry', onClick: () => push('Retrying request…', 'info') }
                  : { label: 'Go back', onClick: () => setScenario(null) }
              }
              secondaryAction={{ label: 'View details', onClick: () => setDetailsOpen(true) }}
            />
          ) : (
            <p className="muted">No error. Pick a scenario above.</p>
          )}
        </Stage>
        <WhyBox
          points={[
            'Each error offers the right recovery: retry for transient failures, not for a 403 or a schema mismatch.',
            'Invalid data is rejected wholesale — better an honest error than a half-rendered, misleading screen.',
            '“View details” exists for debugging without dumping a stack trace on every user.',
          ]}
        />
      </Panel>

      <Panel title="React Error Boundary">
        <p className="muted" style={{ marginBottom: 'var(--space-4)' }}>
          Only this panel is wrapped in a boundary. When the component throws, the rest of the site — header, nav, this
          very page — keeps working. That containment is the whole point.
        </p>
        <div className="demo-row" style={{ marginBottom: 'var(--space-4)' }}>
          <Button variant="danger" onClick={() => setCrash(true)}>
            Detonate component
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setCrash(false)
              setBoundaryKey((k) => k + 1)
            }}
          >
            Reset
          </Button>
        </div>
        <Stage>
          <ErrorBoundary
            resetKey={boundaryKey}
            fallback={(error, reset) => (
              <div className="boundary-fallback" role="alert">
                <p className="boundary-fallback__title">Something went wrong.</p>
                <p className="muted">This component crashed. The rest of the app is unaffected.</p>
                <pre className="boundary-fallback__detail">{error.message}</pre>
                <div className="demo-row">
                  <Button
                    size="sm"
                    onClick={() => {
                      setCrash(false)
                      reset()
                    }}
                  >
                    Try again
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => push('Issue reported (simulated)', 'info')}>
                    Report issue
                  </Button>
                </div>
              </div>
            )}
          >
            <Bomb crash={crash} />
          </ErrorBoundary>
        </Stage>
      </Panel>

      <Modal
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        title="Error details"
        description="What a developer-facing detail view might show — surfaced on demand, not by default."
      >
        <pre className="boundary-fallback__detail">
          {JSON.stringify(
            {
              scenario,
              status: scenario === 'permission' ? 403 : scenario === '500' ? 500 : 'network',
              requestId: 'req_9f2c…',
              retryable: active?.retryable ?? false,
              at: new Date().toISOString(),
            },
            null,
            2,
          )}
        </pre>
      </Modal>
    </div>
  )
}
